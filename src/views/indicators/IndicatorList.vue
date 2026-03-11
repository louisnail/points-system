<template>
  <div class="page-container">
    <div class="page-header">
      <h2>指标列表</h2>
      <el-button type="primary" @click="showForm = true"><el-icon><Plus /></el-icon>新增指标</el-button>
    </div>
    <el-row :gutter="16">
      <el-col :span="5">
        <div class="card-box">
          <div class="card-title">指标分类</div>
          <el-tree
            :data="categories"
            :props="{ label: 'name', children: 'children' }"
            node-key="id"
            highlight-current
            @node-click="handleCategoryClick"
          >
            <template #default="{ data }">
              <span>
                {{ data.name }}
                <el-tag v-if="data.direction === 'positive'" type="success" size="small" style="margin-left: 4px">正向</el-tag>
                <el-tag v-if="data.direction === 'negative'" type="danger" size="small" style="margin-left: 4px">负向</el-tag>
              </span>
            </template>
          </el-tree>
          <div style="margin-top: 12px">
            <el-button link type="primary" size="small" @click="selectedCategory = null">查看全部</el-button>
          </div>
        </div>
      </el-col>
      <el-col :span="19">
        <div class="filter-bar">
          <el-input v-model="keyword" placeholder="搜索指标名称/编码" clearable style="width: 240px">
            <template #prefix><el-icon><Search /></el-icon></template>
          </el-input>
          <el-select v-model="directionFilter" placeholder="方向" clearable style="width: 120px">
            <el-option label="正向" value="positive" />
            <el-option label="负向" value="negative" />
          </el-select>
        </div>
        <div class="card-box">
          <el-table :data="filteredList" stripe>
            <el-table-column prop="code" label="编码" width="110" />
            <el-table-column prop="name" label="指标名称" min-width="160" show-overflow-tooltip />
            <el-table-column prop="categoryName" label="分类" width="100" />
            <el-table-column label="方向" width="80">
              <template #default="{ row }">
                <el-tag :type="row.direction === 'positive' ? 'success' : 'danger'" size="small">
                  {{ row.direction === 'positive' ? '正向' : '负向' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="baseScore" label="基础分" width="80" />
            <el-table-column label="分值范围" width="100">
              <template #default="{ row }">{{ row.minScore }} ~ {{ row.maxScore }}</template>
            </el-table-column>
            <el-table-column label="状态" width="80">
              <template #default="{ row }">
                <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
                  {{ row.status === 1 ? '启用' : '停用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120" fixed="right">
              <template #default="{ row }">
                <el-button link type="primary" size="small" @click="editIndicator(row)">编辑</el-button>
                <el-button link :type="row.status === 1 ? 'warning' : 'success'" size="small" @click="toggleStatus(row)">
                  {{ row.status === 1 ? '停用' : '启用' }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-col>
    </el-row>

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="showForm" :title="editingItem ? '编辑指标' : '新增指标'" width="560px" destroy-on-close>
      <el-form :model="formData" label-width="80px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="指标编码"><el-input v-model="formData.code" /></el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="指标名称"><el-input v-model="formData.name" /></el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="描述"><el-input v-model="formData.description" type="textarea" :rows="2" /></el-form-item>
        <el-form-item label="关键词"><el-input v-model="formData.keywords" placeholder="逗号分隔" /></el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="分类">
              <el-select v-model="formData.categoryId" style="width: 100%">
                <el-option v-for="c in allCategories" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="方向">
              <el-radio-group v-model="formData.direction">
                <el-radio value="positive">正向(加分)</el-radio>
                <el-radio value="negative">负向(扣分)</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="8"><el-form-item label="基础分"><el-input-number v-model="formData.baseScore" :min="1" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="最低分"><el-input-number v-model="formData.minScore" :min="1" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="最高分"><el-input-number v-model="formData.maxScore" :min="1" /></el-form-item></el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="showForm = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { mockIndicators, type MockIndicator } from '@/mock/indicators'
import { mockIndicatorCategories } from '@/mock/indicator-categories'
import { ElMessage } from 'element-plus'

const indicators = ref([...mockIndicators])
const categories = mockIndicatorCategories
const allCategories = mockIndicatorCategories
const selectedCategory = ref<number | null>(null)
const keyword = ref('')
const directionFilter = ref('')
const showForm = ref(false)
const editingItem = ref<MockIndicator | null>(null)

const filteredList = computed(() => {
  return indicators.value.filter(i => {
    if (selectedCategory.value && i.categoryId !== selectedCategory.value) return false
    if (directionFilter.value && i.direction !== directionFilter.value) return false
    if (keyword.value && !i.name.includes(keyword.value) && !i.code.includes(keyword.value)) return false
    return true
  })
})

const formData = reactive({
  code: '', name: '', description: '', keywords: '',
  categoryId: null as number | null, direction: 'positive' as string,
  baseScore: 5, minScore: 1, maxScore: 10,
})

function handleCategoryClick(data: any) {
  selectedCategory.value = data.id
}

function editIndicator(row: MockIndicator) {
  editingItem.value = row
  Object.assign(formData, row)
  showForm.value = true
}

function toggleStatus(row: MockIndicator) {
  row.status = row.status === 1 ? 0 : 1
  ElMessage.success(row.status === 1 ? '已启用' : '已停用')
}

function handleSave() {
  ElMessage.success(editingItem.value ? '编辑成功' : '新增成功')
  showForm.value = false
  editingItem.value = null
}
</script>

<style scoped lang="scss">
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
}
</style>
