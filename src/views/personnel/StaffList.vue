<template>
  <div class="page-container">
    <div class="page-header">
      <h2>员工管理</h2>
      <el-button type="primary" @click="showForm = true">
        <el-icon><Plus /></el-icon>新增员工
      </el-button>
    </div>

    <div class="filter-bar">
      <el-select v-model="filters.department" placeholder="选择部门" clearable style="width: 160px">
        <el-option v-for="d in departmentOptions" :key="d.id" :label="d.name" :value="d.id" />
      </el-select>
      <el-select v-model="filters.status" placeholder="员工状态" clearable style="width: 120px">
        <el-option label="在职" :value="1" />
        <el-option label="冻结" :value="2" />
        <el-option label="离职" :value="3" />
      </el-select>
      <el-input v-model="filters.keyword" placeholder="搜索姓名/工号" clearable style="width: 200px">
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
    </div>

    <div class="card-box">
      <el-table :data="filteredUsers" stripe>
        <el-table-column prop="employeeNo" label="工号" width="100" />
        <el-table-column prop="name" label="姓名" width="80" />
        <el-table-column prop="departmentName" label="部门" width="120" />
        <el-table-column prop="position" label="岗位" width="120" />
        <el-table-column prop="rankLevel" label="职级" width="80" />
        <el-table-column prop="hireDate" label="入职日期" width="110" />
        <el-table-column prop="totalPoints" label="总积分" width="80">
          <template #default="{ row }">
            <span style="font-weight: 600; color: #3b82f6">{{ row.totalPoints }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small">{{ statusMap[row.status]?.label }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="editUser(row)">编辑</el-button>
            <el-button v-if="row.status === 1" link type="warning" size="small" @click="handleFreeze(row)">冻结</el-button>
            <el-button v-if="row.status === 1" link type="danger" size="small" @click="handleResign(row)">离职</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-top: 16px; display: flex; justify-content: flex-end">
        <el-pagination
          v-model:current-page="page"
          :page-size="10"
          :total="filteredUsers.length"
          layout="total, prev, pager, next"
          small
        />
      </div>
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="showForm" :title="editingUser ? '编辑员工' : '新增员工'" width="560px" destroy-on-close>
      <el-form :model="formData" label-width="80px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="姓名"><el-input v-model="formData.name" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="工号"><el-input v-model="formData.employeeNo" /></el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="部门">
              <el-select v-model="formData.departmentId" style="width: 100%">
                <el-option v-for="d in departmentOptions" :key="d.id" :label="d.name" :value="d.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="岗位"><el-input v-model="formData.position" /></el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="职级"><el-input v-model="formData.rankLevel" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入职日期"><el-date-picker v-model="formData.hireDate" style="width: 100%" /></el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="手机"><el-input v-model="formData.phone" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱"><el-input v-model="formData.email" /></el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="showForm = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { mockUsers, type MockUser } from '@/mock/users'
import { mockDepartments } from '@/mock/departments'
import { ElMessage, ElMessageBox } from 'element-plus'

const users = ref([...mockUsers])
const page = ref(1)
const showForm = ref(false)
const editingUser = ref<MockUser | null>(null)

const filters = reactive({ department: null as number | null, status: null as number | null, keyword: '' })

const departmentOptions = mockDepartments.filter(d => d.level <= 2).map(d => ({ id: d.id, name: d.name }))

const statusMap: Record<number, { label: string; type: 'success' | 'primary' | 'warning' | 'info' | 'danger' }> = {
  1: { label: '在职', type: 'success' },
  2: { label: '冻结', type: 'warning' },
  3: { label: '离职', type: 'info' },
}

const filteredUsers = computed(() => {
  return users.value.filter(u => {
    if (filters.department && u.departmentId !== filters.department) return false
    if (filters.status && u.status !== filters.status) return false
    if (filters.keyword && !u.name.includes(filters.keyword) && !u.employeeNo.includes(filters.keyword)) return false
    return true
  })
})

const formData = reactive({
  name: '', employeeNo: '', departmentId: null as number | null,
  position: '', rankLevel: '', hireDate: '', phone: '', email: '',
})

function editUser(row: MockUser) {
  editingUser.value = row
  Object.assign(formData, {
    name: row.name, employeeNo: row.employeeNo, departmentId: row.departmentId,
    position: row.position, rankLevel: row.rankLevel, hireDate: row.hireDate,
    phone: row.phone || '', email: row.email || '',
  })
  showForm.value = true
}

function handleSave() {
  ElMessage.success(editingUser.value ? '编辑成功' : '新增成功')
  showForm.value = false
  editingUser.value = null
}

function handleFreeze(row: MockUser) {
  ElMessageBox.confirm(`确定冻结员工 ${row.name} 吗？`, '提示', { type: 'warning' }).then(() => {
    row.status = 2
    ElMessage.success('已冻结')
  }).catch(() => {})
}

function handleResign(row: MockUser) {
  ElMessageBox.confirm(`确定将员工 ${row.name} 标记为离职吗？`, '提示', { type: 'warning' }).then(() => {
    row.status = 3
    ElMessage.success('已标记离职')
  }).catch(() => {})
}
</script>
