<template>
  <div class="page-container">
    <div class="page-header"><h2>积分快速录入</h2></div>

    <el-row :gutter="20">
      <el-col :span="14">
        <div class="card-box">
          <!-- Step 1: 事件描述 -->
          <div class="section-title">1. 描述事件</div>
          <el-input
            v-model="eventDesc"
            type="textarea"
            :rows="3"
            placeholder="请输入积分事件描述，例如：张三主动帮助新同事熟悉业务流程..."
            @input="handleInput"
          />

          <!-- Step 2: 匹配推荐 -->
          <div class="section-title" style="margin-top: 24px">2. 选择匹配指标</div>
          <div v-if="matchedIndicators.length" class="match-cards">
            <div
              v-for="item in matchedIndicators"
              :key="item.id"
              class="match-card"
              :class="{ active: selectedIndicator?.id === item.id }"
              @click="selectedIndicator = item"
            >
              <div class="match-header">
                <span class="match-name">{{ item.name }}</span>
                <el-tag :type="item.direction === 'positive' ? 'success' : 'danger'" size="small">
                  {{ item.direction === 'positive' ? '+' : '-' }}{{ item.baseScore }}分
                </el-tag>
              </div>
              <div class="match-desc">{{ item.description }}</div>
              <div class="match-footer">
                <span class="match-category">{{ item.categoryName }}</span>
                <span class="match-confidence">匹配度 {{ item.confidence }}%</span>
              </div>
            </div>
          </div>
          <el-empty v-else-if="eventDesc.length > 2" description="未找到匹配指标，请修改描述或手动选择" :image-size="60" />
          <div v-else class="hint-text">输入事件描述后，系统将自动推荐匹配指标</div>

          <!-- Step 3: 选择人员 -->
          <div class="section-title" style="margin-top: 24px">3. 选择被评价人</div>
          <el-select
            v-model="selectedUserIds"
            multiple
            filterable
            placeholder="搜索并选择员工"
            style="width: 100%"
          >
            <el-option-group v-for="dept in usersByDept" :key="dept.label" :label="dept.label">
              <el-option v-for="u in dept.options" :key="u.id" :label="`${u.name} (${u.employeeNo})`" :value="u.id" />
            </el-option-group>
          </el-select>

          <!-- Step 4: 确认 -->
          <div class="section-title" style="margin-top: 24px">4. 确认分值</div>
          <el-row :gutter="16" align="middle">
            <el-col :span="8">
              <el-input-number
                v-model="finalScore"
                :min="selectedIndicator?.minScore || 1"
                :max="selectedIndicator?.maxScore || 20"
                :disabled="!selectedIndicator"
              />
            </el-col>
            <el-col :span="8">
              <el-date-picker v-model="eventDate" placeholder="事件日期" style="width: 100%" />
            </el-col>
            <el-col :span="8">
              <el-button type="primary" size="large" :disabled="!canSubmit" @click="handleSubmit" style="width: 100%">
                <el-icon><Check /></el-icon>提交积分
              </el-button>
            </el-col>
          </el-row>
        </div>
      </el-col>

      <el-col :span="10">
        <div class="card-box">
          <div class="card-title">提交预览</div>
          <el-descriptions :column="1" border size="small" v-if="selectedIndicator && selectedUserIds.length">
            <el-descriptions-item label="事件描述">{{ eventDesc }}</el-descriptions-item>
            <el-descriptions-item label="匹配指标">{{ selectedIndicator.name }}</el-descriptions-item>
            <el-descriptions-item label="积分方向">
              <el-tag :type="selectedIndicator.direction === 'positive' ? 'success' : 'danger'" size="small">
                {{ selectedIndicator.direction === 'positive' ? '加分' : '扣分' }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="积分分值">{{ finalScore }} 分</el-descriptions-item>
            <el-descriptions-item label="被评价人">
              <el-tag v-for="id in selectedUserIds" :key="id" size="small" style="margin: 2px">
                {{ getUserName(id) }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="事件日期">{{ eventDate || '今天' }}</el-descriptions-item>
          </el-descriptions>
          <el-empty v-else description="请完成左侧表单查看预览" :image-size="80" />
        </div>

        <div class="card-box" style="margin-top: 16px">
          <div class="card-title">最近录入</div>
          <el-timeline>
            <el-timeline-item
              v-for="item in recentEntries"
              :key="item.id"
              :timestamp="item.date"
              :type="item.direction === 'positive' ? 'success' : 'danger'"
              placement="top"
            >
              <p style="font-size: 13px">{{ item.user }} — {{ item.event }}</p>
              <p style="font-size: 12px; color: #909399">
                {{ item.indicator }}
                <span :style="{ color: item.direction === 'positive' ? '#67c23a' : '#f56c6c', fontWeight: 600 }">
                  {{ item.direction === 'positive' ? '+' : '-' }}{{ item.score }}
                </span>
              </p>
            </el-timeline-item>
          </el-timeline>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { mockIndicators, type MockIndicator } from '@/mock/indicators'
import { mockUsers } from '@/mock/users'
import { ElMessage } from 'element-plus'

const eventDesc = ref('')
const selectedIndicator = ref<(MockIndicator & { confidence: number }) | null>(null)
const selectedUserIds = ref<number[]>([])
const finalScore = ref(5)
const eventDate = ref('')

interface MatchedIndicator extends MockIndicator {
  confidence: number
}
const matchedIndicators = ref<MatchedIndicator[]>([])

// Mock 关键词匹配
function handleInput() {
  if (eventDesc.value.length < 2) {
    matchedIndicators.value = []
    return
  }
  const text = eventDesc.value.toLowerCase()
  const scored = mockIndicators
    .map(ind => {
      const keywords = ind.keywords.split(',')
      let score = 0
      keywords.forEach(kw => { if (text.includes(kw.trim())) score += 30 })
      if (text.includes(ind.name.substring(0, 2))) score += 20
      // 添加随机基础分使结果更丰富
      score += Math.floor(Math.random() * 15)
      return { ...ind, confidence: Math.min(score, 98) }
    })
    .filter(i => i.confidence > 20)
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3)

  matchedIndicators.value = scored
}

watch(selectedIndicator, (val) => {
  if (val) finalScore.value = val.baseScore
})

// 按部门分组用户
const usersByDept = computed(() => {
  const map = new Map<string, typeof mockUsers>()
  mockUsers.filter(u => u.status === 1).forEach(u => {
    if (!map.has(u.departmentName)) map.set(u.departmentName, [])
    map.get(u.departmentName)!.push(u)
  })
  return Array.from(map.entries()).map(([label, options]) => ({ label, options }))
})

function getUserName(id: number) {
  return mockUsers.find(u => u.id === id)?.name || ''
}

const canSubmit = computed(() => eventDesc.value && selectedIndicator.value && selectedUserIds.value.length > 0)

const recentEntries = [
  { id: 1, date: '2026-03-10', user: '王磊', event: '完成用户中心重构', indicator: '完成项目交付', score: 10, direction: 'positive' },
  { id: 2, date: '2026-03-09', user: '何雪', event: '获得客户专项表扬', indicator: '获得客户表扬', score: 5, direction: 'positive' },
  { id: 3, date: '2026-03-08', user: '冯军', event: '迟到20分钟', indicator: '迟到早退', score: 2, direction: 'negative' },
  { id: 4, date: '2026-03-07', user: '韩飞', event: '技术分享《微服务架构》', indicator: '知识分享', score: 4, direction: 'positive' },
]

function handleSubmit() {
  ElMessage.success(`积分提交成功！已为 ${selectedUserIds.value.length} 人录入积分`)
  eventDesc.value = ''
  selectedIndicator.value = null
  selectedUserIds.value = []
  matchedIndicators.value = []
}
</script>

<style scoped lang="scss">
.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}

.match-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.match-card {
  border: 2px solid #e4e7ed;
  border-radius: 8px;
  padding: 14px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #c6e2ff;
    background: #f5f9ff;
  }

  &.active {
    border-color: #409eff;
    background: #ecf5ff;
  }
}

.match-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.match-name {
  font-weight: 600;
  font-size: 14px;
}

.match-desc {
  font-size: 12px;
  color: #909399;
  margin-bottom: 8px;
}

.match-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.match-category {
  color: #909399;
}

.match-confidence {
  color: #409eff;
  font-weight: 600;
}

.hint-text {
  color: #c0c4cc;
  font-size: 14px;
  text-align: center;
  padding: 20px 0;
}
</style>
