<template>
  <div class="page-container">
    <div class="stat-cards">
      <div class="stat-card" v-for="item in stats" :key="item.label">
        <div class="stat-icon" :style="{ background: item.bg }">
          <el-icon :size="24" :color="item.color"><component :is="item.icon" /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ item.value }}</div>
          <div class="stat-label">{{ item.label }}</div>
        </div>
      </div>
    </div>

    <el-row :gutter="16">
      <el-col :span="16">
        <div class="card-box">
          <div class="card-title">最近积分记录</div>
          <el-table :data="recentRecords" stripe size="small">
            <el-table-column prop="date" label="日期" width="100" />
            <el-table-column prop="event" label="事件描述" show-overflow-tooltip />
            <el-table-column prop="indicator" label="关联指标" width="140" />
            <el-table-column prop="score" label="积分" width="80">
              <template #default="{ row }">
                <span :style="{ color: row.score > 0 ? '#67c23a' : '#f56c6c' }">
                  {{ row.score > 0 ? '+' : '' }}{{ row.score }}
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="80">
              <template #default="{ row }">
                <el-tag :type="row.statusType" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="card-box">
          <div class="card-title">快捷入口</div>
          <div class="quick-actions">
            <el-button type="primary" @click="$router.push('/points/entry')">
              <el-icon><EditPen /></el-icon>积分录入
            </el-button>
            <el-button @click="$router.push('/points/detail')">
              <el-icon><Document /></el-icon>积分明细
            </el-button>
            <el-button @click="$router.push('/ranking/honor')">
              <el-icon><Trophy /></el-icon>龙虎榜
            </el-button>
            <el-button v-if="authStore.isAdmin()" @click="$router.push('/audit/list')">
              <el-icon><Checked /></el-icon>积分审核
            </el-button>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const stats = [
  { label: '我的总积分', value: 186, icon: 'Coin', color: '#3b82f6', bg: '#eff6ff' },
  { label: '本月积分', value: 32, icon: 'TrendCharts', color: '#67c23a', bg: '#f0f9eb' },
  { label: '当前排名', value: 'No.5', icon: 'Trophy', color: '#e6a23c', bg: '#fdf6ec' },
  { label: '待审核', value: 3, icon: 'Bell', color: '#f56c6c', bg: '#fef0f0' },
]

const recentRecords = [
  { date: '2026-03-10', event: '完成用户中心重构项目', indicator: '完成项目交付', score: 10, status: '已通过', statusType: 'success' },
  { date: '2026-03-08', event: '获得客户专项表扬', indicator: '获得客户表扬', score: 5, status: '已通过', statusType: 'success' },
  { date: '2026-03-06', event: '提交代码存在安全漏洞', indicator: '代码质量问题', score: -5, status: '已通过', statusType: 'success' },
  { date: '2026-03-05', event: '主动帮助新同事熟悉业务', indicator: '团队协作贡献', score: 3, status: '待审核', statusType: 'warning' },
  { date: '2026-03-03', event: '提出自动化测试改进方案', indicator: '提出创新方案', score: 8, status: '已通过', statusType: 'success' },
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
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);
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

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
}

.stat-label {
  font-size: 13px;
  color: #909399;
  margin-top: 2px;
}

.quick-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;

  .el-button {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
