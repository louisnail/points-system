<template>
  <div class="page-container">
    <div class="page-header">
      <h2>警示榜</h2>
      <el-select v-model="period" style="width: 120px">
        <el-option label="本月" value="month" />
        <el-option label="本季度" value="quarter" />
        <el-option label="本年度" value="year" />
      </el-select>
    </div>

    <el-alert type="warning" :closable="false" show-icon style="margin-bottom: 20px">
      <template #title>以下为积分排名靠后的员工，仅管理员可见，请关注并予以帮助和引导。</template>
    </el-alert>

    <div class="card-box">
      <el-table :data="warningList" stripe>
        <el-table-column label="排名" width="70">
          <template #default="{ $index }">
            <span class="warning-rank">{{ totalCount - $index }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="department" label="部门" width="140" />
        <el-table-column prop="position" label="岗位" />
        <el-table-column prop="totalPoints" label="总积分" width="100">
          <template #default="{ row }">
            <span style="color: #f56c6c; font-weight: 700">{{ row.totalPoints }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="monthPoints" label="本月积分" width="100">
          <template #default="{ row }">
            <span :style="{ color: row.monthPoints >= 0 ? '#909399' : '#f56c6c' }">{{ row.monthPoints }}</span>
          </template>
        </el-table-column>
        <el-table-column label="趋势" width="80">
          <template #default="{ row }">
            <el-icon v-if="row.trend === 'down'" color="#f56c6c"><Bottom /></el-icon>
            <el-icon v-else-if="row.trend === 'up'" color="#67c23a"><Top /></el-icon>
            <el-icon v-else color="#909399"><Minus /></el-icon>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockRanking } from '@/mock/ranking'

const period = ref('month')
const totalCount = mockRanking.length

const warningList = computed(() => {
  return [...mockRanking].reverse().slice(0, 8)
})
</script>

<style scoped>
.warning-rank {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fef0f0;
  color: #f56c6c;
  font-size: 12px;
  font-weight: 700;
}
</style>
