<template>
  <div class="page-container">
    <div class="page-header"><h2>积分审核</h2></div>
    <el-tabs v-model="activeTab">
      <el-tab-pane name="pending">
        <template #label>待审核 <el-badge :value="pendingList.length" :max="99" /></template>
      </el-tab-pane>
      <el-tab-pane label="已审核" name="done" />
    </el-tabs>

    <div class="card-box">
      <div v-if="activeTab === 'pending'" style="margin-bottom: 12px">
        <el-button type="primary" size="small" :disabled="!selectedIds.length" @click="batchApprove">
          批量通过 ({{ selectedIds.length }})
        </el-button>
      </div>
      <el-table :data="currentList" stripe @selection-change="handleSelectionChange">
        <el-table-column v-if="activeTab === 'pending'" type="selection" width="45" />
        <el-table-column prop="eventDate" label="日期" width="100" />
        <el-table-column prop="userName" label="人员" width="80" />
        <el-table-column prop="departmentName" label="部门" width="110" />
        <el-table-column prop="eventDescription" label="事件描述" min-width="180" show-overflow-tooltip />
        <el-table-column prop="indicatorName" label="指标" width="140" />
        <el-table-column label="积分" width="80">
          <template #default="{ row }">
            <span :style="{ color: row.direction === 'positive' ? '#67c23a' : '#f56c6c', fontWeight: 600 }">
              {{ row.direction === 'positive' ? '+' : '-' }}{{ row.score }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="submittedBy" label="提交人" width="80" />
        <el-table-column v-if="activeTab === 'done'" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.auditStatus === 1 ? 'success' : 'danger'" size="small">
              {{ row.auditStatus === 1 ? '通过' : '驳回' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="activeTab === 'pending'" label="操作" width="140" fixed="right">
          <template #default="{ row }">
            <el-button link type="success" size="small" @click="approve(row)">通过</el-button>
            <el-button link type="danger" size="small" @click="reject(row)">驳回</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockPointsRecords, type MockPointsRecord } from '@/mock/points-records'
import { ElMessage } from 'element-plus'

const activeTab = ref('pending')
const selectedIds = ref<number[]>([])
const records = ref([...mockPointsRecords])

const pendingList = computed(() => records.value.filter(r => r.auditStatus === 0))
const doneList = computed(() => records.value.filter(r => r.auditStatus === 1 || r.auditStatus === 2).slice(0, 50))
const currentList = computed(() => activeTab.value === 'pending' ? pendingList.value : doneList.value)

function handleSelectionChange(rows: MockPointsRecord[]) {
  selectedIds.value = rows.map(r => r.id)
}

function approve(row: MockPointsRecord) {
  row.auditStatus = 1
  ElMessage.success(`已通过 ${row.userName} 的积分记录`)
}

function reject(row: MockPointsRecord) {
  row.auditStatus = 2
  ElMessage.warning(`已驳回 ${row.userName} 的积分记录`)
}

function batchApprove() {
  records.value.forEach(r => {
    if (selectedIds.value.includes(r.id)) r.auditStatus = 1
  })
  ElMessage.success(`批量通过 ${selectedIds.value.length} 条记录`)
  selectedIds.value = []
}
</script>
