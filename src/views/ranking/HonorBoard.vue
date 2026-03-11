<template>
  <div class="page-container">
    <div class="page-header">
      <h2>龙虎榜</h2>
      <div>
        <el-select v-model="period" style="width: 120px; margin-right: 12px">
          <el-option label="本月" value="month" />
          <el-option label="本季度" value="quarter" />
          <el-option label="本年度" value="year" />
        </el-select>
        <el-select v-model="department" placeholder="全部部门" clearable style="width: 140px">
          <el-option v-for="d in departments" :key="d" :label="d" :value="d" />
        </el-select>
      </div>
    </div>

    <!-- Top 3 -->
    <div class="top3-section">
      <div
        v-for="(item, idx) in top3"
        :key="item.userId"
        class="top-card"
        :class="`rank-${idx + 1}`"
        :style="{ order: idx === 0 ? 1 : idx === 1 ? 0 : 2 }"
      >
        <div class="rank-badge">{{ idx + 1 }}</div>
        <div class="avatar-circle" :style="{ background: avatarColors[idx] }">
          {{ item.name.substring(0, 1) }}
        </div>
        <div class="top-name">{{ item.name }}</div>
        <div class="top-dept">{{ item.department }}</div>
        <div class="top-points">{{ item.totalPoints }}</div>
        <div class="top-label">积分</div>
      </div>
    </div>

    <!-- 4-10 名 -->
    <div class="card-box" style="margin-top: 24px">
      <el-table :data="restList" stripe>
        <el-table-column label="排名" width="70">
          <template #default="{ row }">
            <span class="rank-num">{{ row.rank }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="department" label="部门" />
        <el-table-column prop="position" label="岗位" />
        <el-table-column prop="totalPoints" label="总积分" width="100">
          <template #default="{ row }">
            <span style="color: #3b82f6; font-weight: 700">{{ row.totalPoints }}</span>
          </template>
        </el-table-column>
        <el-table-column label="趋势" width="80">
          <template #default="{ row }">
            <el-icon v-if="row.trend === 'up'" color="#67c23a"><Top /></el-icon>
            <el-icon v-else-if="row.trend === 'down'" color="#f56c6c"><Bottom /></el-icon>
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
import { mockDepartments } from '@/mock/departments'

const period = ref('month')
const department = ref('')
const departments = [...new Set(mockDepartments.filter(d => d.level === 2).map(d => d.name))]

const filteredRanking = computed(() => {
  if (!department.value) return mockRanking
  return mockRanking.filter(r => r.department === department.value)
})

const top3 = computed(() => filteredRanking.value.slice(0, 3))
const restList = computed(() => filteredRanking.value.slice(3, 10))

const avatarColors = ['#e6a23c', '#909399', '#cd7f32']
</script>

<style scoped lang="scss">
.top3-section {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 24px;
  padding: 20px 0;
}

.top-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 32px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  position: relative;
  transition: transform 0.3s;

  &:hover { transform: translateY(-4px); }

  &.rank-1 {
    padding: 32px 40px;
    box-shadow: 0 8px 24px rgba(230, 162, 60, 0.15);
    border: 2px solid #e6a23c;
  }
  &.rank-2 { border: 2px solid #c0c4cc; }
  &.rank-3 { border: 2px solid #cd7f32; }
}

.rank-badge {
  position: absolute;
  top: -12px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #e6a23c;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;

  .rank-2 & { background: #909399; }
  .rank-3 & { background: #cd7f32; }
}

.avatar-circle {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 8px;

  .rank-1 & { width: 68px; height: 68px; font-size: 26px; }
}

.top-name { font-size: 16px; font-weight: 700; color: #303133; }
.top-dept { font-size: 12px; color: #909399; margin: 4px 0 12px; }
.top-points { font-size: 28px; font-weight: 800; color: #e6a23c; .rank-1 & { font-size: 34px; } }
.top-label { font-size: 12px; color: #909399; }

.rank-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #f0f2f5;
  font-size: 12px;
  font-weight: 700;
  color: #606266;
}
</style>
