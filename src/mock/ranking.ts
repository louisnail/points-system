import { mockUsers } from './users'
import { mockPointsRecords } from './points-records'

export interface RankingItem {
  rank: number
  userId: number
  name: string
  department: string
  position: string
  totalPoints: number
  monthPoints: number
  trend: 'up' | 'down' | 'same'
}

// 根据积分记录汇总，生成排名
function generateRanking(): RankingItem[] {
  const pointsMap = new Map<number, number>()
  const monthMap = new Map<number, number>()

  mockPointsRecords.filter(r => r.auditStatus === 1).forEach(r => {
    const pts = r.direction === 'positive' ? r.score : -r.score
    pointsMap.set(r.userId, (pointsMap.get(r.userId) || 0) + pts)
    if (r.eventDate >= '2026-03-01') {
      monthMap.set(r.userId, (monthMap.get(r.userId) || 0) + pts)
    }
  })

  const activeUsers = mockUsers.filter(u => u.status === 1)
  const ranking = activeUsers.map(u => ({
    rank: 0,
    userId: u.id,
    name: u.name,
    department: u.departmentName,
    position: u.position,
    totalPoints: u.totalPoints + (pointsMap.get(u.id) || 0),
    monthPoints: monthMap.get(u.id) || 0,
    trend: (['up', 'down', 'same'] as const)[Math.floor(Math.random() * 3)],
  }))

  ranking.sort((a, b) => b.totalPoints - a.totalPoints)
  ranking.forEach((item, idx) => { item.rank = idx + 1 })

  return ranking
}

export const mockRanking = generateRanking()
