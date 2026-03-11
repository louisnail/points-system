<template>
  <div class="page-container">
    <div class="page-header"><h2>趋势分析</h2></div>
    <div class="card-box">
      <div class="card-title">近12个月积分发放趋势</div>
      <v-chart :option="lineOption" style="height: 380px" autoresize />
    </div>
    <div class="card-box" style="margin-top: 16px">
      <div class="card-title">月度对比数据</div>
      <el-table :data="tableData" stripe size="small">
        <el-table-column prop="month" label="月份" width="100" />
        <el-table-column prop="positive" label="加分" width="100">
          <template #default="{ row }"><span style="color: #67c23a">{{ row.positive }}</span></template>
        </el-table-column>
        <el-table-column prop="negative" label="扣分" width="100">
          <template #default="{ row }"><span style="color: #f56c6c">{{ row.negative }}</span></template>
        </el-table-column>
        <el-table-column prop="net" label="净积分" width="100">
          <template #default="{ row }"><span style="color: #409eff; font-weight: 600">{{ row.net }}</span></template>
        </el-table-column>
        <el-table-column label="环比" width="100">
          <template #default="{ $index }">
            <span v-if="$index > 0" :style="{ color: chainRate($index) >= 0 ? '#67c23a' : '#f56c6c' }">
              {{ chainRate($index) >= 0 ? '+' : '' }}{{ chainRate($index).toFixed(1) }}%
            </span>
            <span v-else style="color: #909399">—</span>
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
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { monthlyTrend } from '@/mock/dashboard'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, LegendComponent])

const tableData = monthlyTrend

function chainRate(idx: number) {
  if (idx === 0) return 0
  const prev = monthlyTrend[idx - 1].net
  const curr = monthlyTrend[idx].net
  return prev ? ((curr - prev) / prev) * 100 : 0
}

const lineOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['加分', '扣分'], bottom: 0 },
  xAxis: { type: 'category', data: monthlyTrend.map(m => m.month), boundaryGap: false },
  yAxis: { type: 'value' },
  series: [
    { name: '加分', type: 'line', data: monthlyTrend.map(m => m.positive), smooth: true, lineStyle: { color: '#67c23a', width: 2 }, areaStyle: { color: 'rgba(103,194,58,0.15)' }, itemStyle: { color: '#67c23a' } },
    { name: '扣分', type: 'line', data: monthlyTrend.map(m => m.negative), smooth: true, lineStyle: { color: '#f56c6c', width: 2 }, areaStyle: { color: 'rgba(245,108,108,0.1)' }, itemStyle: { color: '#f56c6c' } },
  ],
  grid: { left: 50, right: 20, top: 20, bottom: 40 },
}
</script>

<style scoped>
.card-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 16px; }
</style>
