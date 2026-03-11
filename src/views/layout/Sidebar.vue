<template>
  <div class="sidebar-wrapper">
    <div class="sidebar-logo" :class="{ collapsed: appStore.sidebarCollapsed }">
      <el-icon :size="24" color="#3b82f6"><Odometer /></el-icon>
      <span v-show="!appStore.sidebarCollapsed" class="logo-text">积分管理系统</span>
    </div>
    <el-scrollbar>
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        :collapse-transition="false"
        background-color="#1e293b"
        text-color="#94a3b8"
        active-text-color="#3b82f6"
        router
      >
        <!-- 工作台 -->
        <el-menu-item index="/home">
          <el-icon><HomeFilled /></el-icon>
          <template #title>工作台</template>
        </el-menu-item>

        <!-- 人员管理 -->
        <el-sub-menu v-if="authStore.isAdmin()" index="personnel">
          <template #title>
            <el-icon><User /></el-icon>
            <span>人员管理</span>
          </template>
          <el-menu-item index="/personnel/staff">员工管理</el-menu-item>
          <el-menu-item index="/personnel/departments">部门管理</el-menu-item>
        </el-sub-menu>

        <!-- 指标库管理 -->
        <el-sub-menu v-if="authStore.isAdmin()" index="indicators">
          <template #title>
            <el-icon><List /></el-icon>
            <span>指标库管理</span>
          </template>
          <el-menu-item index="/indicators/list">指标列表</el-menu-item>
          <el-menu-item index="/indicators/categories">分类管理</el-menu-item>
        </el-sub-menu>

        <!-- 积分管理 -->
        <el-sub-menu index="points">
          <template #title>
            <el-icon><EditPen /></el-icon>
            <span>积分管理</span>
          </template>
          <el-menu-item index="/points/entry">积分录入</el-menu-item>
          <el-menu-item index="/points/detail">积分明细</el-menu-item>
          <el-menu-item v-if="authStore.isAdmin()" index="/points/stats">积分统计</el-menu-item>
        </el-sub-menu>

        <!-- 积分审核 -->
        <el-menu-item v-if="authStore.isAdmin()" index="/audit/list">
          <el-icon><Checked /></el-icon>
          <template #title>积分审核</template>
        </el-menu-item>

        <!-- 排名展示 -->
        <el-sub-menu index="ranking">
          <template #title>
            <el-icon><Trophy /></el-icon>
            <span>排名展示</span>
          </template>
          <el-menu-item index="/ranking/honor">龙虎榜</el-menu-item>
          <el-menu-item v-if="authStore.isAdmin()" index="/ranking/warning">警示榜</el-menu-item>
        </el-sub-menu>

        <!-- 管理驾驶舱 -->
        <el-sub-menu v-if="authStore.isAdmin()" index="dashboard">
          <template #title>
            <el-icon><Odometer /></el-icon>
            <span>管理驾驶舱</span>
          </template>
          <el-menu-item index="/dashboard/overview">积分总览</el-menu-item>
          <el-menu-item index="/dashboard/trend">趋势分析</el-menu-item>
          <el-menu-item index="/dashboard/team">团队分析</el-menu-item>
        </el-sub-menu>

        <!-- 系统管理 -->
        <el-sub-menu v-if="authStore.hasRole(['super_admin'])" index="system">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>系统管理</span>
          </template>
          <el-menu-item index="/system/roles">角色管理</el-menu-item>
          <el-menu-item index="/system/config">系统配置</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const appStore = useAppStore()
const authStore = useAuthStore()

const activeMenu = computed(() => route.path)
</script>

<style scoped lang="scss">
.sidebar-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sidebar-logo {
  height: 56px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);

  &.collapsed {
    justify-content: center;
    padding: 0;
  }
}

.logo-text {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
}

.el-scrollbar {
  flex: 1;
}

:deep(.el-menu) {
  border-right: none;
}

:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  transition: all 0.2s ease;

  &:hover {
    background-color: #334155 !important;
  }
}

:deep(.el-menu-item.is-active) {
  border-left: 3px solid #3b82f6;
  background-color: rgba(59, 130, 246, 0.08) !important;
}
</style>
