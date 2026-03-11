export interface MockIndicator {
  id: number
  code: string
  name: string
  description: string
  keywords: string
  categoryId: number
  categoryName: string
  direction: 'positive' | 'negative'
  baseScore: number
  minScore: number
  maxScore: number
  status: number
}

export const mockIndicators: MockIndicator[] = [
  // 工作业绩 (正向)
  { id: 1, code: 'PERF-001', name: '完成项目交付', description: '按时保质完成项目里程碑或整体交付', keywords: '项目,交付,完成,上线,里程碑', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 10, minScore: 5, maxScore: 20, status: 1 },
  { id: 2, code: 'PERF-002', name: '月度绩效A级', description: '月度绩效考核获得A级评定', keywords: '绩效,考核,A级,优秀', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 15, minScore: 10, maxScore: 20, status: 1 },
  { id: 3, code: 'PERF-003', name: '超额完成目标', description: '超额完成季度或年度工作目标', keywords: '超额,目标,完成,季度,年度', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 12, minScore: 8, maxScore: 20, status: 1 },
  { id: 4, code: 'PERF-004', name: '独立解决技术难题', description: '独立攻克关键技术难题，推动项目进展', keywords: '技术,难题,攻克,解决,突破', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 8, minScore: 5, maxScore: 15, status: 1 },
  { id: 5, code: 'PERF-005', name: '工作质量优异', description: '工作成果获得上级或客户高度认可', keywords: '质量,优异,认可,表彰', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 6, minScore: 3, maxScore: 10, status: 1 },
  { id: 6, code: 'PERF-006', name: '关键Bug修复', description: '及时修复线上关键Bug，避免重大损失', keywords: 'Bug,修复,线上,紧急,故障', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 8, minScore: 5, maxScore: 12, status: 1 },
  { id: 7, code: 'PERF-007', name: '文档编写规范', description: '编写高质量技术文档或项目文档', keywords: '文档,编写,规范,技术文档', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 3, minScore: 2, maxScore: 5, status: 1 },
  { id: 8, code: 'PERF-008', name: '流程优化改进', description: '提出并落地工作流程优化方案', keywords: '流程,优化,改进,效率', categoryId: 1, categoryName: '工作业绩', direction: 'positive', baseScore: 6, minScore: 3, maxScore: 10, status: 1 },

  // 团队协作 (正向)
  { id: 9, code: 'TEAM-001', name: '主动帮助同事', description: '主动帮助同事解决工作困难', keywords: '帮助,同事,协助,支持', categoryId: 2, categoryName: '团队协作', direction: 'positive', baseScore: 3, minScore: 2, maxScore: 5, status: 1 },
  { id: 10, code: 'TEAM-002', name: '跨部门协作贡献', description: '在跨部门项目中做出突出贡献', keywords: '跨部门,协作,合作,项目', categoryId: 2, categoryName: '团队协作', direction: 'positive', baseScore: 6, minScore: 3, maxScore: 10, status: 1 },
  { id: 11, code: 'TEAM-003', name: '带教新人', description: '主动带教新入职员工，帮助快速融入', keywords: '带教,新人,导师,入职,培训', categoryId: 2, categoryName: '团队协作', direction: 'positive', baseScore: 5, minScore: 3, maxScore: 8, status: 1 },
  { id: 12, code: 'TEAM-004', name: '团队建设活动', description: '组织或积极参与团队建设活动', keywords: '团建,活动,组织,参与', categoryId: 2, categoryName: '团队协作', direction: 'positive', baseScore: 2, minScore: 1, maxScore: 4, status: 1 },
  { id: 13, code: 'TEAM-005', name: '知识分享', description: '进行技术分享、培训或经验交流', keywords: '分享,培训,交流,讲座,技术', categoryId: 2, categoryName: '团队协作', direction: 'positive', baseScore: 4, minScore: 2, maxScore: 6, status: 1 },

  // 创新贡献 (正向)
  { id: 14, code: 'INNO-001', name: '提出创新方案', description: '提出被采纳的创新改进方案', keywords: '创新,方案,改进,提案,建议', categoryId: 3, categoryName: '创新贡献', direction: 'positive', baseScore: 8, minScore: 5, maxScore: 15, status: 1 },
  { id: 15, code: 'INNO-002', name: '技术专利申报', description: '申请或获得技术专利', keywords: '专利,申报,发明,技术', categoryId: 3, categoryName: '创新贡献', direction: 'positive', baseScore: 15, minScore: 10, maxScore: 25, status: 1 },
  { id: 16, code: 'INNO-003', name: '工具研发', description: '自主研发提效工具被团队采用', keywords: '工具,研发,提效,自动化', categoryId: 3, categoryName: '创新贡献', direction: 'positive', baseScore: 10, minScore: 5, maxScore: 15, status: 1 },
  { id: 17, code: 'INNO-004', name: '成本节约方案', description: '提出并落地成本节约方案', keywords: '成本,节约,降本,方案', categoryId: 3, categoryName: '创新贡献', direction: 'positive', baseScore: 8, minScore: 5, maxScore: 15, status: 1 },

  // 客户服务 (正向)
  { id: 18, code: 'SERV-001', name: '获得客户表扬', description: '获得客户书面或口头表扬', keywords: '客户,表扬,好评,满意,感谢', categoryId: 4, categoryName: '客户服务', direction: 'positive', baseScore: 5, minScore: 3, maxScore: 8, status: 1 },
  { id: 19, code: 'SERV-002', name: '客户满意度提升', description: '负责的客户满意度评分显著提升', keywords: '满意度,提升,客户,评分', categoryId: 4, categoryName: '客户服务', direction: 'positive', baseScore: 8, minScore: 5, maxScore: 12, status: 1 },
  { id: 20, code: 'SERV-003', name: '紧急需求响应', description: '快速响应并妥善处理客户紧急需求', keywords: '紧急,响应,需求,处理', categoryId: 4, categoryName: '客户服务', direction: 'positive', baseScore: 5, minScore: 3, maxScore: 8, status: 1 },

  // 行为规范 (负向)
  { id: 21, code: 'BEH-001', name: '迟到早退', description: '无正当理由迟到或早退', keywords: '迟到,早退,考勤,旷工', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 2, minScore: 1, maxScore: 5, status: 1 },
  { id: 22, code: 'BEH-002', name: '代码质量问题', description: '提交代码存在严重质量问题', keywords: '代码,质量,Bug,缺陷,问题', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 5, minScore: 3, maxScore: 10, status: 1 },
  { id: 23, code: 'BEH-003', name: '客户投诉', description: '因工作失误导致客户投诉', keywords: '投诉,失误,客户,差评', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 8, minScore: 5, maxScore: 15, status: 1 },
  { id: 24, code: 'BEH-004', name: '违反安全规范', description: '违反信息安全或工作安全规范', keywords: '安全,违规,泄密,规范', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 10, minScore: 5, maxScore: 20, status: 1 },
  { id: 25, code: 'BEH-005', name: '未按时提交工作', description: '未在截止日期前提交工作成果', keywords: '延期,逾期,截止,超期', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 3, minScore: 2, maxScore: 5, status: 1 },
  { id: 26, code: 'BEH-006', name: '工作态度消极', description: '工作态度消极，影响团队氛围', keywords: '消极,态度,懈怠,敷衍', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 5, minScore: 3, maxScore: 8, status: 1 },
  { id: 27, code: 'BEH-007', name: '会议缺席', description: '无故缺席重要会议', keywords: '会议,缺席,缺勤,未参加', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 2, minScore: 1, maxScore: 3, status: 1 },
  { id: 28, code: 'BEH-008', name: '线上故障责任', description: '因个人失误导致线上故障', keywords: '故障,事故,线上,宕机,失误', categoryId: 5, categoryName: '行为规范', direction: 'negative', baseScore: 10, minScore: 5, maxScore: 20, status: 1 },

  // 学习成长 (正向)
  { id: 29, code: 'GROW-001', name: '获得专业认证', description: '获得行业认可的专业认证', keywords: '认证,证书,考试,资质', categoryId: 6, categoryName: '学习成长', direction: 'positive', baseScore: 10, minScore: 5, maxScore: 15, status: 1 },
  { id: 30, code: 'GROW-002', name: '参加外部培训', description: '参加外部培训并获得结业', keywords: '培训,学习,课程,结业', categoryId: 6, categoryName: '学习成长', direction: 'positive', baseScore: 4, minScore: 2, maxScore: 6, status: 1 },
  { id: 31, code: 'GROW-003', name: '发表技术文章', description: '在公司内外发表技术文章', keywords: '文章,发表,博客,技术', categoryId: 6, categoryName: '学习成长', direction: 'positive', baseScore: 5, minScore: 3, maxScore: 8, status: 1 },
  { id: 32, code: 'GROW-004', name: '开源项目贡献', description: '为开源项目做出有价值的贡献', keywords: '开源,贡献,GitHub,社区', categoryId: 6, categoryName: '学习成长', direction: 'positive', baseScore: 6, minScore: 3, maxScore: 10, status: 1 },
]
