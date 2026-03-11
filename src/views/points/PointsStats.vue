<template>
  <div class="page-container">
    <div class="page-header"><h2>积分统计</h2></div>
    <el-tabs v-model="activeTab">
      <el-tab-pane label="月度统计" name="month" />
      <el-tab-pane label="季度统计" name="quarter" />
      <el-tab-pane label="年度统计" name="year" />
    </el-tabs>

    <el-row :gutter="16">
      <el-col :span="14">
        <div class="card-box">
          <div class="card-title">各部门积分对比</div>
          <v-chart :option="barOption" style="height: 350px" autoresize />
        </div>
      </el-col>
      <el-col :span="10">
        <div class="card-box">
          <div class="card-title">积分方向占比</div>
          <v-chart :option="pieOption" style="height: 350px" autoresize />
        </div>
      </el-col>
    </el-row>

    <div class="card-box" style="margin-top: 16px">
      <div class="card-title">统计汇总表</div>
      <el-table :data="summaryData" stripe>
        <el-table-column prop="department" label="部门" />
        <el-table-column prop="members" label="人数" width="80" />
        <el-table-column prop="positive" label="加分合计" width="100">
          <template #default="{ row }"><span style="color: #67c23a">+{{ row.positive }}</span></template>
        </el-table-column>
        <el-table-column prop="negative" label="扣分合计" width="100">
          <template #default="{ row }"><span style="color: #f56c6c">-{{ row.negative }}</span></template>
        </el-table-column>
        <el-table-column prop="net" label="净积分" width="100">
          <template #default="{ row }"><span style="font-weight: 600; color: #409eff">{{ row.net }}</span></template>
        </el-table-column>
        <el-table-column prop="avg" label="人均积分" width="100" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { departmentStats } from '@/mock/dashboard'

use([CanvasRenderer, BarChart, PieChart, GridComponent, TooltipComponent, LegendComponent])

const activeTab = ref('month')

const barOption = {
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: departmentStats.map(d => d.name) },
  yAxis: { type: 'value' },
  series: [
    { name: '总积分', type: 'bar', data: departmentStats.map(d => d.points), itemStyle: { color: '#409eff', borderRadius: [4, 4, 0, 0] } },
  ],
  grid: { left: 40, right: 20, top: 20, bottom: 40 },
}

const pieOption = {
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    data: [
      { name: '正向加分', value: 7520, itemStyle: { color: '#67c23a' } },
      { name: '负向扣分', value: 1980, itemStyle: { color: '#f56c6c' } },
    ],
    label: { formatter: '{b}\n{d}%' },
  }],
}

const summaryData = departmentStats.map(d => ({
  department: d.name,
  members: d.members,
  positive: Math.round(d.points * 0.8),
  negative: Math.round(d.points * 0.2),
  net: Math.round(d.points * 0.6),
  avg: d.avg.toFixed(1),
}))
</script>

<style scoped>
.card-title { font-size: 15px; font-weight: 600; color: #303133; margin-bottom: 16px; }
</style>
