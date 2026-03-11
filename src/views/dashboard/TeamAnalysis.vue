<template>
  <div class="page-container">
    <div class="page-header">
      <h2>团队分析</h2>
      <el-select v-model="selectedDept" style="width: 160px">
        <el-option v-for="t in teams" :key="t.name" :label="t.name" :value="t.name" />
      </el-select>
    </div>

    <el-row :gutter="16">
      <el-col :span="12">
        <div class="card-box">
          <div class="card-title">团队积分维度分布</div>
          <v-chart :option="radarOption" style="height: 350px" autoresize />
        </div>
      </el-col>
      <el-col :span="12">
        <div class="card-box">
          <div class="card-title">团队成员积分排名</div>
          <v-chart :option="memberBarOption" style="height: 350px" autoresize />
        </div>
      </el-col>
    </el-row>

    <div class="card-box" style="margin-top: 16px">
      <div class="card-title">健康度评估</div>
      <div class="health-cards">
        <div v-for="item in healthMetrics" :key="item.label" class="health-card">
          <div class="health-score" :style="{ color: item.color }">{{ item.score }}</div>
          <div class="health-label">{{ item.label }}</div>
          <el-progress :percentage="item.percentage" :color="item.color" :stroke-width="6" :show-text="false" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { RadarChart, BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent, RadarComponent } from 'echarts/components'
import { teamRadar } from '@/mock/dashboard'
import { mockUsers } from '@/mock/users'

use([CanvasRenderer, RadarChart, BarChart, GridComponent, TooltipComponent, LegendComponent, RadarComponent])

const teams = teamRadar.teams
const selectedDept = ref(teams[0].name)

const currentTeam = computed(() => teams.find(t => t.name === selectedDept.value) || teams[0])

const radarOption = computed(() => ({
  radar: {
    indicator: teamRadar.categories.map(c => ({ name: c, max: 100 })),
    shape: 'polygon',
  },
  series: [{
    type: 'radar',
    data: [{ value: currentTeam.value.values, name: selectedDept.value, areaStyle: { color: 'rgba(64,158,255,0.2)' } }],
    lineStyle: { color: '#409eff' },
    itemStyle: { color: '#409eff' },
  }],
  tooltip: {},
}))

const deptMembers = computed(() =>
  mockUsers.filter(u => u.departmentName === selectedDept.value || u.departmentName.includes(selectedDept.value.replace('部', '')))
    .filter(u => u.status === 1)
    .sort((a, b) => b.totalPoints - a.totalPoints)
    .slice(0, 8)
)

const memberBarOption = computed(() => ({
  xAxis: { type: 'value' },
  yAxis: { type: 'category', data: deptMembers.value.map(m => m.name).reverse() },
  series: [{
    type: 'bar',
    data: deptMembers.value.map(m => m.totalPoints).reverse(),
    itemStyle: { color: '#409eff', borderRadius: [0, 4, 4, 0] },
    barWidth: 18,
  }],
  grid: { left: 60, right: 30, top: 10, bottom: 20 },
  tooltip: { trigger: 'axis' },
}))

const healthMetrics = [
  { label: '积分活跃度', score: '86', percentage: 86, color: '#67c23a' },
  { label: '指标覆盖率', score: '72', percentage: 72, color: '#409eff' },
  { label: '审核及时率', score: '93', percentage: 93, color: '#67c23a' },
  { label: '积分均衡度', score: '68', percentage: 68, color: '#e6a23c' },
]
</script>

<style scoped lang="scss">
.card-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 16px; }

.health-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.health-card {
  text-align: center;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
}

.health-score {
  font-size: 32px;
  font-weight: 800;
}

.health-label {
  font-size: 13px;
  color: #909399;
  margin: 6px 0 12px;
}
</style>
