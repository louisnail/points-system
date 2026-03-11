<template>
  <div class="page-container">
    <div class="page-header">
      <h2>指标分类管理</h2>
      <el-button type="primary" @click="showAdd = true"><el-icon><Plus /></el-icon>新增分类</el-button>
    </div>
    <div class="card-box">
      <el-table :data="categories" row-key="id" default-expand-all :tree-props="{ children: 'children' }">
        <el-table-column prop="name" label="分类名称" min-width="200" />
        <el-table-column prop="code" label="分类编码" width="150" />
        <el-table-column label="方向" width="100">
          <template #default="{ row }">
            <el-tag v-if="row.direction === 'positive'" type="success" size="small">正向</el-tag>
            <el-tag v-else-if="row.direction === 'negative'" type="danger" size="small">负向</el-tag>
            <span v-else>—</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160">
          <template #default>
            <el-button link type="primary" size="small">编辑</el-button>
            <el-button link type="danger" size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="showAdd" title="新增分类" width="420px">
      <el-form label-width="80px">
        <el-form-item label="分类名称"><el-input placeholder="请输入分类名称" /></el-form-item>
        <el-form-item label="分类编码"><el-input placeholder="请输入编码" /></el-form-item>
        <el-form-item label="方向">
          <el-radio-group model-value="positive">
            <el-radio value="positive">正向</el-radio>
            <el-radio value="negative">负向</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAdd = false">取消</el-button>
        <el-button type="primary" @click="showAdd = false; ElMessage.success('新增成功')">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { mockIndicatorCategories } from '@/mock/indicator-categories'
import { ElMessage } from 'element-plus'

const categories = mockIndicatorCategories
const showAdd = ref(false)
</script>
