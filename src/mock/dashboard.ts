// 驾驶舱 Mock 数据

export const dashboardOverview = {
  totalPoints: 8956,
  totalUsers: 28,
  monthPoints: 1234,
  activeRate: 89.3,
  pointsGrowth: 12.5,
  userGrowth: 2,
  monthGrowth: -3.2,
  activeGrowth: 5.1,
}

export const monthlyTrend = [
  { month: '2025-04', positive: 620, negative: 180, net: 440 },
  { month: '2025-05', positive: 750, negative: 210, net: 540 },
  { month: '2025-06', positive: 680, negative: 150, net: 530 },
  { month: '2025-07', positive: 820, negative: 240, net: 580 },
  { month: '2025-08', positive: 710, negative: 190, net: 520 },
  { month: '2025-09', positive: 890, negative: 220, net: 670 },
  { month: '2025-10', positive: 760, negative: 200, net: 560 },
  { month: '2025-11', positive: 940, negative: 260, net: 680 },
  { month: '2025-12', positive: 850, negative: 230, net: 620 },
  { month: '2026-01', positive: 980, negative: 280, net: 700 },
  { month: '2026-02', positive: 920, negative: 250, net: 670 },
  { month: '2026-03', positive: 1050, negative: 290, net: 760 },
]

export const departmentStats = [
  { name: '技术研发部', points: 2850, members: 12, avg: 237.5 },
  { name: '产品设计部', points: 1680, members: 6, avg: 280.0 },
  { name: '市场营销部', points: 1520, members: 6, avg: 253.3 },
  { name: '人力资源部', points: 890, members: 3, avg: 296.7 },
  { name: '财务部', points: 780, members: 3, avg: 260.0 },
]

export const teamRadar = {
  categories: ['工作业绩', '团队协作', '创新贡献', '客户服务', '学习成长', '行为规范'],
  teams: [
    { name: '技术研发部', values: [85, 78, 92, 60, 88, 75] },
    { name: '产品设计部', values: [80, 85, 75, 82, 70, 80] },
    { name: '市场营销部', values: [75, 80, 65, 90, 60, 82] },
  ],
}

export const indicatorUsage = [
  { name: '完成项目交付', count: 45, percentage: 18.2 },
  { name: '主动帮助同事', count: 38, percentage: 15.4 },
  { name: '迟到早退', count: 32, percentage: 13.0 },
  { name: '月度绩效A级', count: 28, percentage: 11.3 },
  { name: '获得客户表扬', count: 25, percentage: 10.1 },
  { name: '提出创新方案', count: 22, percentage: 8.9 },
  { name: '代码质量问题', count: 18, percentage: 7.3 },
  { name: '知识分享', count: 15, percentage: 6.1 },
  { name: '带教新人', count: 12, percentage: 4.9 },
  { name: '获得专业认证', count: 8, percentage: 3.2 },
]

export const aiInsights = [
  { type: 'warning', title: '后端组积分突降', message: '后端组本月积分较前3个月均值下降42%，建议关注团队工作状态和项目压力情况。', department: '后端组', metric: '-42%' },
  { type: 'info', title: '前端组创新活跃', message: '前端组本月"创新贡献"类积分占比达35%，远超公司平均15%，创新氛围良好。', department: '前端组', metric: '+35%' },
  { type: 'warning', title: '行为规范扣分集中', message: '"迟到早退"扣分占所有扣分的38%，建议加强考勤管理或排查是否存在系统性原因。', department: '全公司', metric: '38%' },
  { type: 'success', title: '客户满意度关联积分提升', message: '获得"客户表扬"积分的员工中，80%同时有"工作质量优异"加分，正向循环已建立。', department: '全公司', metric: '80%' },
  { type: 'info', title: '指标使用不均衡', message: '32个指标中有8个近3个月从未被使用，建议评估其适用性并考虑优化或移除。', department: '全公司', metric: '8个' },
]
