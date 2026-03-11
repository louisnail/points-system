export interface MockIndicatorCategory {
  id: number
  name: string
  code: string
  parentId: number | null
  direction: 'positive' | 'negative' | null
  children?: MockIndicatorCategory[]
}

export const mockIndicatorCategories: MockIndicatorCategory[] = [
  { id: 1, name: '工作业绩', code: 'PERFORMANCE', parentId: null, direction: 'positive' },
  { id: 2, name: '团队协作', code: 'TEAMWORK', parentId: null, direction: 'positive' },
  { id: 3, name: '创新贡献', code: 'INNOVATION', parentId: null, direction: 'positive' },
  { id: 4, name: '客户服务', code: 'SERVICE', parentId: null, direction: 'positive' },
  { id: 5, name: '行为规范', code: 'BEHAVIOR', parentId: null, direction: 'negative' },
  { id: 6, name: '学习成长', code: 'GROWTH', parentId: null, direction: 'positive' },
]

export function buildCategoryTree(list: MockIndicatorCategory[]): MockIndicatorCategory[] {
  const map = new Map<number, MockIndicatorCategory>()
  const roots: MockIndicatorCategory[] = []
  list.forEach(c => map.set(c.id, { ...c, children: [] }))
  map.forEach(c => {
    if (c.parentId && map.has(c.parentId)) {
      map.get(c.parentId)!.children!.push(c)
    } else if (!c.parentId) {
      roots.push(c)
    }
  })
  return roots
}
