<template>
  <div class="page-container">
    <div class="page-header"><h2>积分总览</h2></div>

    <div class="stat-cards">
      <div v-for="item in statCards" :key="item.label" class="stat-card">
        <div class="stat-icon" :style="{ background: item.bg }">
          <el-icon :size="24" :color="item.color"><component :is="item.icon" /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ item.value }}</div>
          <div class="stat-label">{{ item.label }}</div>
          <div class="stat-growth" :class="{ up: item.growth > 0, down: item.growth < 0 }">
            <el-icon v-if="item.growth > 0"><Top /></el-icon>
            <el-icon v-else-if="item.growth < 0"><Bottom /></el-icon>
            {{ Math.abs(item.growth) }}%
          </div>
        </div>
      </div>
    </div>

    <el-row :gutter="16">
      <el-col :span="14">
        <div class="card-box">
          <div class="card-title">积分发放趋势</div>
          <v-chart :option="trendOption" style="height: 320px" autoresize />
        </div>
      </el-col>
      <el-col :span="10">
        <div class="card-box">
          <div class="card-title">部门积分对比</div>
          <v-chart :option="deptOption" style="height: 320px" autoresize />
        </div>
      </el-col>
    </el-row>

    <div class="card-box" style="margin-top: 16px">
      <div class="card-title">最近动态</div>
      <el-table :data="recentActivities" stripe size="small">
        <el-table-column prop="time" label="时间" width="100" />
        <el-table-column prop="user" label="人员" width="80" />
        <el-table-column prop="action" label="动态" />
        <el-table-column prop="points" label="积分" width="80">
          <template #default="{ row }">
            <span :style="{ color: row.points > 0 ? '#67c23a' : '#f56c6c', fontWeight: 600 }">
              {{ row.points > 0 ? '+' : '' }}{{ row.points }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { dashboardOverview, monthlyTrend, departmentStats } from '@/mock/dashboard'

use([CanvasRenderer, LineChart, BarChart, GridComponent, TooltipComponent, LegendComponent])

const o = dashboardOverview
const statCards = [
  { label: '积分总量', value: o.totalPoints.toLocaleString(), icon: 'Coin', color: '#3b82f6', bg: '#eff6ff', growth: o.pointsGrowth },
  { label: '参与人数', value: o.totalUsers, icon: 'User', color: '#67c23a', bg: '#f0f9eb', growth: o.userGrowth },
  { label: '本月发放', value: o.monthPoints.toLocaleString(), icon: 'TrendCharts', color: '#e6a23c', bg: '#fdf6ec', growth: o.monthGrowth },
  { label: '活跃率', value: o.activeRate + '%', icon: 'Aim', color: '#f56c6c', bg: '#fef0f0', growth: o.activeGrowth },
]

const trendOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['加分', '扣分', '净积分'], bottom: 0 },
  xAxis: { type: 'category', data: monthlyTrend.map(m => m.month.substring(5)), boundaryGap: false },
  yAxis: { type: 'value' },
  series: [
    { name: '加分', type: 'line', data: monthlyTrend.map(m => m.positive), smooth: true, lineStyle: { color: '#67c23a' }, itemStyle: { color: '#67c23a' }, areaStyle: { color: 'rgba(103,194,58,0.1)' } },
    { name: '扣分', type: 'line', data: monthlyTrend.map(m => m.negative), smooth: true, lineStyle: { color: '#f56c6c' }, itemStyle: { color: '#f56c6c' } },
    { name: '净积分', type: 'line', data: monthlyTrend.map(m => m.net), smooth: true, lineStyle: { color: '#3b82f6', width: 3 }, itemStyle: { color: '#3b82f6' } },
  ],
  grid: { left: 50, right: 20, top: 20, bottom: 40 },
}

const deptOption = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: departmentStats.map(d => d.name), axisLabel: { rotate: 20 } },
  yAxis: { type: 'value' },
  series: [{
    type: 'bar',
    data: departmentStats.map(d => d.points),
    itemStyle: { color: '#3b82f6', borderRadius: [4, 4, 0, 0] },
    barWidth: 30,
  }],
  grid: { left: 50, right: 10, top: 20, bottom: 60 },
}

const recentActivities = [
  { time: '03-10', user: '王磊', action: '完成用户中心重构项目 → 完成项目交付', points: 10 },
  { time: '03-10', user: '何雪', action: '获得客户书面感谢信 → 获得客户表扬', points: 5 },
  { time: '03-09', user: '冯军', action: '上班迟到15分钟 → 迟到早退', points: -2 },
  { time: '03-09', user: '韩飞', action: '组织周五技术分享会 → 知识分享', points: 4 },
  { time: '03-08', user: '罗宇', action: '提出自动化测试改进方案 → 提出创新方案', points: 8 },
  { time: '03-08', user: '唐馨', action: '主动帮助新同事熟悉业务 → 主动帮助同事', points: 3 },
]
</script>

<style scoped lang="scss">
.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}
.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);
  }
}
.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stat-value { font-size: 28px; font-weight: 700; color: #1e293b; }
.stat-label { font-size: 13px; color: #909399; margin-top: 2px; }
.stat-growth {
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 2px;
  &.up { color: #67c23a; }
  &.down { color: #f56c6c; }
}
</style>
