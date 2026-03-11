<template>
  <div class="page-container">
    <div class="page-header"><h2>系统配置</h2></div>
    <div class="card-box">
      <el-form label-width="160px" style="max-width: 600px">
        <template v-for="(group, groupName) in groupedConfig" :key="groupName">
          <el-divider content-position="left">{{ groupName }}</el-divider>
          <el-form-item v-for="item in group" :key="item.key" :label="item.label">
            <el-switch v-if="item.type === 'boolean'" v-model="item.value" />
            <el-input-number v-else-if="item.type === 'number'" v-model="(item as any).value" :min="1" />
            <el-input v-else v-model="(item as any).value" />
          </el-form-item>
        </template>
        <el-form-item>
          <el-button type="primary" @click="ElMessage.success('配置已保存')">保存配置</el-button>
          <el-button @click="ElMessage.info('已恢复默认')">恢复默认</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { mockSystemConfig } from '@/mock/system'
import { ElMessage } from 'element-plus'

const configData = reactive(mockSystemConfig.map(c => ({ ...c })))

const groupedConfig = computed(() => {
  const map: Record<string, typeof configData> = {}
  configData.forEach(c => {
    if (!map[c.group]) map[c.group] = []
    map[c.group].push(c)
  })
  return map
})
</script>
