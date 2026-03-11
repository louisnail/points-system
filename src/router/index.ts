import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/LoginView.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/display',
    name: 'Display',
    component: () => import('@/views/ranking/DisplayScreen.vue'),
    meta: { title: '展示大屏' },
  },
  {
    path: '/',
    component: () => import('@/views/layout/MainLayout.vue'),
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/HomeView.vue'),
        meta: { title: '工作台', icon: 'HomeFilled' },
      },
      // 人员管理
      {
        path: 'personnel/staff',
        name: 'StaffList',
        component: () => import('@/views/personnel/StaffList.vue'),
        meta: { title: '员工管理', icon: 'User', parent: '人员管理' },
      },
      {
        path: 'personnel/departments',
        name: 'DepartmentTree',
        component: () => import('@/views/personnel/DepartmentTree.vue'),
        meta: { title: '部门管理', icon: 'OfficeBuilding', parent: '人员管理' },
      },
      // 指标库管理
      {
        path: 'indicators/list',
        name: 'IndicatorList',
        component: () => import('@/views/indicators/IndicatorList.vue'),
        meta: { title: '指标列表', icon: 'List', parent: '指标库管理' },
      },
      {
        path: 'indicators/categories',
        name: 'CategoryManage',
        component: () => import('@/views/indicators/CategoryManage.vue'),
        meta: { title: '分类管理', icon: 'Collection', parent: '指标库管理' },
      },
      // 积分管理
      {
        path: 'points/entry',
        name: 'QuickEntry',
        component: () => import('@/views/points/QuickEntry.vue'),
        meta: { title: '积分录入', icon: 'EditPen', parent: '积分管理' },
      },
      {
        path: 'points/detail',
        name: 'PointsDetail',
        component: () => import('@/views/points/PointsDetail.vue'),
        meta: { title: '积分明细', icon: 'Document', parent: '积分管理' },
      },
      {
        path: 'points/stats',
        name: 'PointsStats',
        component: () => import('@/views/points/PointsStats.vue'),
        meta: { title: '积分统计', icon: 'DataAnalysis', parent: '积分管理' },
      },
      // 积分审核
      {
        path: 'audit/list',
        name: 'AuditList',
        component: () => import('@/views/audit/AuditList.vue'),
        meta: { title: '积分审核', icon: 'Checked', parent: '积分审核' },
      },
      // 排名展示
      {
        path: 'ranking/honor',
        name: 'HonorBoard',
        component: () => import('@/views/ranking/HonorBoard.vue'),
        meta: { title: '龙虎榜', icon: 'Trophy', parent: '排名展示' },
      },
      {
        path: 'ranking/warning',
        name: 'WarningBoard',
        component: () => import('@/views/ranking/WarningBoard.vue'),
        meta: { title: '警示榜', icon: 'WarningFilled', parent: '排名展示' },
      },
      // 管理驾驶舱
      {
        path: 'dashboard/overview',
        name: 'DashboardOverview',
        component: () => import('@/views/dashboard/Overview.vue'),
        meta: { title: '积分总览', icon: 'Odometer', parent: '管理驾驶舱' },
      },
      {
        path: 'dashboard/trend',
        name: 'TrendAnalysis',
        component: () => import('@/views/dashboard/TrendAnalysis.vue'),
        meta: { title: '趋势分析', icon: 'TrendCharts', parent: '管理驾驶舱' },
      },
      {
        path: 'dashboard/team',
        name: 'TeamAnalysis',
        component: () => import('@/views/dashboard/TeamAnalysis.vue'),
        meta: { title: '团队分析', icon: 'Coordinate', parent: '管理驾驶舱' },
      },
      // 系统管理
      {
        path: 'system/roles',
        name: 'RoleManage',
        component: () => import('@/views/system/RoleManage.vue'),
        meta: { title: '角色管理', icon: 'UserFilled', parent: '系统管理' },
      },
      {
        path: 'system/config',
        name: 'SystemConfig',
        component: () => import('@/views/system/SystemConfig.vue'),
        meta: { title: '系统配置', icon: 'Setting', parent: '系统管理' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  const role = localStorage.getItem('userRole')
  if (to.path !== '/login' && to.path !== '/display' && !role) {
    next('/login')
  } else {
    document.title = `${(to.meta as any).title || '积分系统'} - 员工积分管理系统`
    next()
  }
})

export default router
