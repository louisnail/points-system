import { mockUsers } from './users'
import { mockIndicators } from './indicators'

export interface MockPointsRecord {
  id: number
  userId: number
  userName: string
  departmentName: string
  indicatorId: number
  indicatorName: string
  eventDescription: string
  direction: 'positive' | 'negative'
  score: number
  eventDate: string
  source: 'manual' | 'import'
  auditStatus: number // 0待审 1通过 2驳回 3免审
  submittedBy: string
  auditedBy?: string
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomDate(startMonth: number, endMonth: number): string {
  const month = startMonth + Math.floor(Math.random() * (endMonth - startMonth + 1))
  const day = 1 + Math.floor(Math.random() * 28)
  return `2026-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

const events: Record<number, string[]> = {
  1: ['按时完成Q1项目交付', '用户中心重构项目上线', '完成支付系统2.0交付', '完成移动端适配项目'],
  2: ['月度绩效考核获得A级', '季度考核绩效A', '月度绩效评定为优秀'],
  3: ['超额完成Q1销售目标120%', '提前两周完成季度开发目标'],
  4: ['独立解决分布式锁技术难题', '攻克高并发场景性能瓶颈'],
  6: ['紧急修复支付回调Bug', '修复线上数据一致性Bug'],
  9: ['主动帮助新同事熟悉业务流程', '协助同事解决跨域问题'],
  10: ['参与跨部门联合项目表现突出', '协调产研联合上线'],
  11: ['带教2名新员工快速上手', '作为导师指导实习生'],
  13: ['组织周五技术分享会', '进行Vue3新特性培训'],
  14: ['提出自动化测试改进方案', '提出缓存架构优化方案'],
  16: ['开发代码审查自动化工具', '研发部署脚本提效工具'],
  18: ['获得客户书面感谢信', '客户专项表扬'],
  20: ['快速响应客户紧急需求并解决', '连夜处理线上紧急问题'],
  21: ['上班迟到15分钟', '未打卡早退'],
  22: ['提交代码存在SQL注入漏洞', '代码Review发现严重逻辑错误'],
  23: ['客户反馈响应过慢投诉', '交付延期导致客户不满'],
  24: ['误将测试数据推送到生产环境', '违规使用客户数据'],
  25: ['未在截止日期前提交周报', '延期提交项目文档'],
  28: ['部署脚本错误导致线上服务中断20分钟', '配置错误导致服务降级'],
  29: ['获得PMP项目管理认证', '获得AWS解决方案架构师认证'],
  31: ['发表技术博客《Vue3性能优化实践》', '撰写团队技术规范文档'],
}

const activeUsers = mockUsers.filter(u => u.status === 1)
const submitters = ['张伟', '李娜', '周杰', '孙芳', '钱进', '黄婷']

export const mockPointsRecords: MockPointsRecord[] = []

let id = 1
for (let i = 0; i < 200; i++) {
  const user = randomItem(activeUsers)
  const indicator = randomItem(mockIndicators)
  const eventList = events[indicator.id] || [`${indicator.name}相关事件`]
  const auditStatus = Math.random() > 0.15 ? 1 : (Math.random() > 0.5 ? 0 : 2)

  mockPointsRecords.push({
    id: id++,
    userId: user.id,
    userName: user.name,
    departmentName: user.departmentName,
    indicatorId: indicator.id,
    indicatorName: indicator.name,
    eventDescription: randomItem(eventList),
    direction: indicator.direction,
    score: indicator.baseScore,
    eventDate: randomDate(1, 3),
    source: Math.random() > 0.2 ? 'manual' : 'import',
    auditStatus,
    submittedBy: randomItem(submitters),
    auditedBy: auditStatus === 1 ? randomItem(submitters) : undefined,
  })
}

// 按日期倒序排列
mockPointsRecords.sort((a, b) => b.eventDate.localeCompare(a.eventDate))
