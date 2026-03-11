<template>
  <div class="display-screen">
    <div class="screen-header">
      <h1>员工积分管理系统 — 展示大屏</h1>
      <div class="header-info">
        <span>{{ currentTime }}</span>
        <el-button text size="small" style="color: #8899aa" @click="$router.push('/')">返回系统</el-button>
      </div>
    </div>

    <div class="screen-grid">
      <!-- 左上: 龙虎榜 -->
      <div class="screen-card">
        <div class="card-header">
          <span class="card-icon">&#127942;</span> 龙虎榜 TOP 10
        </div>
        <div class="rank-list">
          <div v-for="(item, idx) in top10" :key="item.userId" class="rank-item">
            <span class="rank-no" :class="{ gold: idx === 0, silver: idx === 1, bronze: idx === 2 }">{{ idx + 1 }}</span>
            <span class="rank-name">{{ item.name }}</span>
            <span class="rank-dept">{{ item.department }}</span>
            <span class="rank-score">{{ item.totalPoints }}</span>
          </div>
        </div>
      </div>

      <!-- 右上: 部门排名柱状图 -->
      <div class="screen-card">
        <div class="card-header">
          <span class="card-icon">&#128202;</span> 部门积分排名
        </div>
        <v-chart :option="barOption" style="height: calc(100% - 40px)" autoresize />
      </div>

      <!-- 左下: 积分趋势折线图 -->
      <div class="screen-card">
        <div class="card-header">
          <span class="card-icon">&#128200;</span> 积分趋势
        </div>
        <v-chart :option="lineOption" style="height: calc(100% - 40px)" autoresize />
      </div>

      <!-- 右下: 数据概览 -->
      <div class="screen-card">
        <div class="card-header">
          <span class="card-icon">&#128161;</span> 数据概览
        </div>
        <div class="data-grid">
          <div class="data-item" v-for="item in overviewData" :key="item.label">
            <div class="data-value" :style="{ color: item.color }">{{ item.value }}</div>
            <div class="data-label">{{ item.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart, LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { mockRanking } from '@/mock/ranking'
import { departmentStats, monthlyTrend, dashboardOverview } from '@/mock/dashboard'
import dayjs from 'dayjs'

use([CanvasRenderer, BarChart, LineChart, GridComponent, TooltipComponent, LegendComponent])

const top10 = mockRanking.slice(0, 10)

const currentTime = ref(dayjs().format('YYYY-MM-DD HH:mm:ss'))
let timer: ReturnType<typeof setInterval>
onMounted(() => { timer = setInterval(() => { currentTime.value = dayjs().format('YYYY-MM-DD HH:mm:ss') }, 1000) })
onUnmounted(() => clearInterval(timer))

const textColor = '#8899aa'

const barOption = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'value', axisLabel: { color: textColor }, splitLine: { lineStyle: { color: '#1e3a5f' } } },
  yAxis: { type: 'category', data: departmentStats.map(d => d.name).reverse(), axisLabel: { color: textColor } },
  series: [{
    type: 'bar',
    data: departmentStats.map(d => d.points).reverse(),
    itemStyle: {
      borderRadius: [0, 4, 4, 0],
      color: { type: 'linear', x: 0, y: 0, x2: 1, y2: 0, colorStops: [{ offset: 0, color: '#0088ff' }, { offset: 1, color: '#00d4ff' }] },
    },
    barWidth: 20,
  }],
  grid: { left: 100, right: 30, top: 10, bottom: 30 },
}

const lineOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['加分', '扣分'], textStyle: { color: textColor }, top: 0 },
  xAxis: { type: 'category', data: monthlyTrend.map(m => m.month.substring(5)), axisLabel: { color: textColor }, boundaryGap: false },
  yAxis: { type: 'value', axisLabel: { color: textColor }, splitLine: { lineStyle: { color: '#1e3a5f' } } },
  series: [
    { name: '加分', type: 'line', data: monthlyTrend.map(m => m.positive), smooth: true, lineStyle: { color: '#00d4ff' }, areaStyle: { color: 'rgba(0,212,255,0.1)' }, itemStyle: { color: '#00d4ff' } },
    { name: '扣分', type: 'line', data: monthlyTrend.map(m => m.negative), smooth: true, lineStyle: { color: '#ff6b6b' }, areaStyle: { color: 'rgba(255,107,107,0.1)' }, itemStyle: { color: '#ff6b6b' } },
  ],
  grid: { left: 50, right: 20, top: 35, bottom: 30 },
}

const overviewData = [
  { label: '总员工数', value: dashboardOverview.totalUsers, color: '#00d4ff' },
  { label: '总积分', value: dashboardOverview.totalPoints.toLocaleString(), color: '#e6a23c' },
  { label: '本月发放', value: dashboardOverview.monthPoints.toLocaleString(), color: '#67c23a' },
  { label: '活跃率', value: dashboardOverview.activeRate + '%', color: '#409eff' },
]
</script>

<style scoped lang="scss">
.display-screen {
  width: 100vw;
  height: 100vh;
  background: #0d1b2a;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.screen-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;

  h1 {
    font-size: 22px;
    color: #e0e6ed;
    background: linear-gradient(90deg, #00d4ff, #409eff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .header-info {
    color: #8899aa;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 16px;
  }
}

.screen-grid {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 16px;
  min-height: 0;
}

.screen-card {
  background: #1b2838;
  border: 1px solid #1e3a5f;
  border-radius: 8px;
  padding: 16px;
  overflow: hidden;
}

.card-header {
  font-size: 15px;
  font-weight: 600;
  color: #e0e6ed;
  margin-bottom: 12px;

  .card-icon {
    margin-right: 6px;
  }
}

.rank-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rank-item {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.02);

  &:hover { background: rgba(255, 255, 255, 0.05); }
}

.rank-no {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #8899aa;
  background: rgba(255, 255, 255, 0.05);
  margin-right: 12px;

  &.gold { background: #e6a23c; color: #fff; }
  &.silver { background: #909399; color: #fff; }
  &.bronze { background: #cd7f32; color: #fff; }
}

.rank-name { color: #e0e6ed; font-weight: 600; width: 80px; }
.rank-dept { color: #8899aa; font-size: 12px; flex: 1; }
.rank-score { color: #00d4ff; font-weight: 700; font-size: 16px; }

.data-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  height: calc(100% - 40px);
  align-content: center;
}

.data-item {
  text-align: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border: 1px solid #1e3a5f;
}

.data-value {
  font-size: 36px;
  font-weight: 800;
}

.data-label {
  font-size: 13px;
  color: #8899aa;
  margin-top: 6px;
}
</style>
