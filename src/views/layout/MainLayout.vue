<template>
  <el-container class="main-layout">
    <el-aside :width="appStore.sidebarCollapsed ? '64px' : '220px'" class="sidebar-container">
      <Sidebar />
    </el-aside>
    <el-container>
      <el-header class="main-header" height="56px">
        <Header />
      </el-header>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useAppStore } from '@/stores/app'
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'

const appStore = useAppStore()
</script>

<style scoped lang="scss">
.main-layout {
  height: 100vh;
}

.sidebar-container {
  background: #1e293b;
  transition: width 0.3s;
  overflow: hidden;
}

.main-header {
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  padding: 0 20px;
  display: flex;
  align-items: center;
  position: relative;
  z-index: 1;
}

.main-content {
  background: #f8fafc;
  overflow-y: auto;
}
</style>
