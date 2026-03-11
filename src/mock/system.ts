export const mockRoles = [
  { id: 1, name: '超级管理员', code: 'super_admin', description: '系统最高权限，可管理所有模块', isSystem: true, userCount: 1 },
  { id: 2, name: '部门管理员', code: 'dept_admin', description: '管理本部门数据，审核积分', isSystem: true, userCount: 5 },
  { id: 3, name: '普通员工', code: 'employee', description: '录入积分反馈，查看个人数据', isSystem: true, userCount: 24 },
]

export const mockPermissions = [
  { id: 1, name: '人员管理', code: 'personnel', module: 'personnel', children: [
    { id: 11, name: '查看员工', code: 'personnel:view' },
    { id: 12, name: '新增员工', code: 'personnel:create' },
    { id: 13, name: '编辑员工', code: 'personnel:edit' },
    { id: 14, name: '导入导出', code: 'personnel:import' },
    { id: 15, name: '离职管理', code: 'personnel:resign' },
    { id: 16, name: '部门管理', code: 'personnel:department' },
  ]},
  { id: 2, name: '指标库管理', code: 'indicators', module: 'indicators', children: [
    { id: 21, name: '查看指标', code: 'indicators:view' },
    { id: 22, name: '新增指标', code: 'indicators:create' },
    { id: 23, name: '编辑指标', code: 'indicators:edit' },
    { id: 24, name: '导入导出', code: 'indicators:import' },
    { id: 25, name: '分类管理', code: 'indicators:category' },
  ]},
  { id: 3, name: '积分管理', code: 'points', module: 'points', children: [
    { id: 31, name: '积分录入', code: 'points:create' },
    { id: 32, name: '查看明细', code: 'points:view' },
    { id: 33, name: '积分统计', code: 'points:stats' },
    { id: 34, name: '批量导入', code: 'points:import' },
  ]},
  { id: 4, name: '积分审核', code: 'audit', module: 'audit', children: [
    { id: 41, name: '审核操作', code: 'audit:operate' },
    { id: 42, name: '规则管理', code: 'audit:rules' },
  ]},
  { id: 5, name: '排名展示', code: 'ranking', module: 'ranking', children: [
    { id: 51, name: '查看龙虎榜', code: 'ranking:honor' },
    { id: 52, name: '查看警示榜', code: 'ranking:warning' },
  ]},
  { id: 6, name: '管理驾驶舱', code: 'dashboard', module: 'dashboard', children: [
    { id: 61, name: '数据总览', code: 'dashboard:overview' },
    { id: 62, name: '趋势分析', code: 'dashboard:trend' },
    { id: 63, name: '团队分析', code: 'dashboard:team' },
    { id: 64, name: 'AI分析', code: 'dashboard:ai' },
  ]},
  { id: 7, name: '系统管理', code: 'system', module: 'system', children: [
    { id: 71, name: '角色管理', code: 'system:roles' },
    { id: 72, name: '系统配置', code: 'system:config' },
    { id: 73, name: '操作日志', code: 'system:logs' },
  ]},
]

export const mockSystemConfig = [
  { key: 'ranking.top_n', value: 10, label: '龙虎榜显示人数', group: '排名设置', type: 'number' },
  { key: 'ranking.black_list_public', value: false, label: '警示榜是否公开', group: '排名设置', type: 'boolean' },
  { key: 'resign.keep_history', value: true, label: '离职保留历史积分', group: '人员设置', type: 'boolean' },
  { key: 'display.scroll_interval', value: 10, label: '大屏轮播间隔(秒)', group: '大屏设置', type: 'number' },
  { key: 'points.year_reset', value: true, label: '年度积分重置', group: '积分设置', type: 'boolean' },
  { key: 'audit.enabled', value: true, label: '启用审核流程', group: '审核设置', type: 'boolean' },
  { key: 'audit.auto_approve_threshold', value: 5, label: '免审分值阈值', group: '审核设置', type: 'number' },
]
