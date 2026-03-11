<template>
  <div class="page-container">
    <div class="page-header"><h2>角色管理</h2></div>
    <div class="card-box">
      <el-table :data="roles" stripe>
        <el-table-column prop="name" label="角色名称" width="140" />
        <el-table-column prop="code" label="角色编码" width="140" />
        <el-table-column prop="description" label="描述" />
        <el-table-column prop="userCount" label="用户数" width="80" />
        <el-table-column label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isSystem ? 'info' : undefined" size="small">{{ row.isSystem ? '系统内置' : '自定义' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="showPermDialog(row)">配置权限</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="`配置权限 — ${currentRole?.name}`" width="500px">
      <el-tree
        :data="permissions"
        :props="{ label: 'name', children: 'children' }"
        show-checkbox
        default-expand-all
        node-key="id"
        :default-checked-keys="checkedKeys"
      />
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="dialogVisible = false; ElMessage.success('权限配置已保存')">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { mockRoles, mockPermissions } from '@/mock/system'
import { ElMessage } from 'element-plus'

const roles = mockRoles
const permissions = mockPermissions
const dialogVisible = ref(false)
const currentRole = ref<typeof mockRoles[0] | null>(null)
const checkedKeys = ref<number[]>([])

function showPermDialog(role: typeof mockRoles[0]) {
  currentRole.value = role
  // 模拟：超管全选，部门管理员部分选，员工最少
  if (role.code === 'super_admin') {
    checkedKeys.value = permissions.flatMap(p => (p.children || []).map(c => c.id))
  } else if (role.code === 'dept_admin') {
    checkedKeys.value = [11, 21, 22, 23, 31, 32, 33, 41, 51, 52, 61, 62, 63]
  } else {
    checkedKeys.value = [31, 32, 51]
  }
  dialogVisible.value = true
}
</script>
