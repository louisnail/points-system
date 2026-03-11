<template>
  <div class="page-container">
    <div class="page-header"><h2>部门管理</h2></div>
    <el-row :gutter="16">
      <el-col :span="10">
        <div class="card-box">
          <div class="card-title">组织架构</div>
          <el-tree
            :data="treeData"
            :props="{ label: 'name', children: 'children' }"
            node-key="id"
            default-expand-all
            highlight-current
            @node-click="handleNodeClick"
          >
            <template #default="{ data }">
              <span class="tree-node">
                <el-icon v-if="data.children?.length"><OfficeBuilding /></el-icon>
                <el-icon v-else><User /></el-icon>
                <span>{{ data.name }}</span>
                <el-tag size="small" type="info" style="margin-left: 8px">{{ data.memberCount }}人</el-tag>
              </span>
            </template>
          </el-tree>
        </div>
      </el-col>
      <el-col :span="14">
        <div class="card-box" v-if="selectedDept">
          <div class="card-title">{{ selectedDept.name }} — 部门详情</div>
          <el-descriptions :column="2" border size="small" style="margin-bottom: 20px">
            <el-descriptions-item label="部门编码">{{ selectedDept.code }}</el-descriptions-item>
            <el-descriptions-item label="部门层级">第{{ selectedDept.level }}级</el-descriptions-item>
            <el-descriptions-item label="部门负责人">{{ selectedDept.leaderName || '—' }}</el-descriptions-item>
            <el-descriptions-item label="成员数量">{{ selectedDept.memberCount }}人</el-descriptions-item>
            <el-descriptions-item label="部门状态">
              <el-tag :type="selectedDept.status === 1 ? 'success' : 'info'" size="small">
                {{ selectedDept.status === 1 ? '启用' : '停用' }}
              </el-tag>
            </el-descriptions-item>
          </el-descriptions>
          <div class="card-title">部门成员</div>
          <el-table :data="deptMembers" stripe size="small">
            <el-table-column prop="employeeNo" label="工号" width="90" />
            <el-table-column prop="name" label="姓名" width="80" />
            <el-table-column prop="position" label="岗位" />
            <el-table-column prop="rankLevel" label="职级" width="70" />
            <el-table-column prop="totalPoints" label="总积分" width="80">
              <template #default="{ row }">
                <span style="color: #409eff; font-weight: 600">{{ row.totalPoints }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="card-box empty-hint" v-else>
          <el-empty description="请在左侧选择部门查看详情" />
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { departmentTree, type MockDepartment } from '@/mock/departments'
import { mockUsers } from '@/mock/users'

const treeData = departmentTree
const selectedDept = ref<MockDepartment | null>(null)

const deptMembers = computed(() => {
  if (!selectedDept.value) return []
  return mockUsers.filter(u => u.departmentId === selectedDept.value!.id && u.status !== 3)
})

function handleNodeClick(data: MockDepartment) {
  selectedDept.value = data
}
</script>

<style scoped lang="scss">
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}
.tree-node {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}
.empty-hint {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
