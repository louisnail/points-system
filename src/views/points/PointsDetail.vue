<template>
  <div class="page-container">
    <div class="page-header"><h2>积分明细</h2></div>
    <div class="filter-bar">
      <el-select v-model="filters.department" placeholder="部门" clearable style="width: 140px">
        <el-option v-for="d in departments" :key="d" :label="d" :value="d" />
      </el-select>
      <el-select v-model="filters.auditStatus" placeholder="审核状态" clearable style="width: 120px">
        <el-option label="待审核" :value="0" /><el-option label="已通过" :value="1" />
        <el-option label="已驳回" :value="2" />
      </el-select>
      <el-select v-model="filters.direction" placeholder="方向" clearable style="width: 100px">
        <el-option label="加分" value="positive" /><el-option label="扣分" value="negative" />
      </el-select>
      <el-date-picker v-model="filters.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" style="width: 260px" />
      <el-input v-model="filters.keyword" placeholder="搜索人员/事件" clearable style="width: 180px">
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
    </div>
    <div class="card-box">
      <el-table :data="pagedData" stripe>
        <el-table-column prop="eventDate" label="日期" width="100" />
        <el-table-column prop="userName" label="人员" width="80" />
        <el-table-column prop="departmentName" label="部门" width="110" />
        <el-table-column prop="eventDescription" label="事件描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="indicatorName" label="关联指标" width="140" show-overflow-tooltip />
        <el-table-column label="积分" width="80">
          <template #default="{ row }">
            <span :style="{ color: row.direction === 'positive' ? '#67c23a' : '#f56c6c', fontWeight: 600 }">
              {{ row.direction === 'positive' ? '+' : '-' }}{{ row.score }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="审核" width="80">
          <template #default="{ row }">
            <el-tag :type="auditStatusMap[row.auditStatus].type" size="small">{{ auditStatusMap[row.auditStatus].label }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="submittedBy" label="提交人" width="80" />
      </el-table>
      <div style="margin-top: 16px; display: flex; justify-content: flex-end">
        <el-pagination v-model:current-page="page" :page-size="15" :total="filteredData.length" layout="total, prev, pager, next" small />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { mockPointsRecords } from '@/mock/points-records'
import { mockDepartments } from '@/mock/departments'

const page = ref(1)
const filters = reactive({ department: '', auditStatus: null as number | null, direction: '', dateRange: null as any, keyword: '' })

const departments = [...new Set(mockDepartments.map(d => d.name))]

const auditStatusMap: Record<number, { label: string; type: 'success' | 'primary' | 'warning' | 'info' | 'danger' }> = {
  0: { label: '待审核', type: 'warning' },
  1: { label: '已通过', type: 'success' },
  2: { label: '已驳回', type: 'danger' },
  3: { label: '免审', type: 'info' },
}

const filteredData = computed(() => {
  return mockPointsRecords.filter(r => {
    if (filters.department && r.departmentName !== filters.department) return false
    if (filters.auditStatus !== null && r.auditStatus !== filters.auditStatus) return false
    if (filters.direction && r.direction !== filters.direction) return false
    if (filters.keyword && !r.userName.includes(filters.keyword) && !r.eventDescription.includes(filters.keyword)) return false
    return true
  })
})

const pagedData = computed(() => {
  const start = (page.value - 1) * 15
  return filteredData.value.slice(start, start + 15)
})
</script>
