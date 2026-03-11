export interface MockDepartment {
  id: number
  name: string
  code: string
  parentId: number | null
  level: number
  leaderName: string | null
  memberCount: number
  status: number
  children?: MockDepartment[]
}

export const mockDepartments: MockDepartment[] = [
  { id: 1, name: '总公司', code: 'HQ', parentId: null, level: 1, leaderName: '张伟', memberCount: 30, status: 1 },
  { id: 2, name: '技术研发部', code: 'RD', parentId: 1, level: 2, leaderName: '李娜', memberCount: 12, status: 1 },
  { id: 3, name: '前端组', code: 'RD-FE', parentId: 2, level: 3, leaderName: '王磊', memberCount: 4, status: 1 },
  { id: 4, name: '后端组', code: 'RD-BE', parentId: 2, level: 3, leaderName: '赵敏', memberCount: 5, status: 1 },
  { id: 5, name: '测试组', code: 'RD-QA', parentId: 2, level: 3, leaderName: '周杰', memberCount: 3, status: 1 },
  { id: 6, name: '产品设计部', code: 'PD', parentId: 1, level: 2, leaderName: '孙芳', memberCount: 6, status: 1 },
  { id: 7, name: '产品组', code: 'PD-PM', parentId: 6, level: 3, leaderName: '吴强', memberCount: 3, status: 1 },
  { id: 8, name: '设计组', code: 'PD-UX', parentId: 6, level: 3, leaderName: '郑丽', memberCount: 3, status: 1 },
  { id: 9, name: '市场营销部', code: 'MK', parentId: 1, level: 2, leaderName: '钱进', memberCount: 6, status: 1 },
  { id: 10, name: '品牌组', code: 'MK-BR', parentId: 9, level: 3, leaderName: '陈晨', memberCount: 3, status: 1 },
  { id: 11, name: '运营组', code: 'MK-OP', parentId: 9, level: 3, leaderName: '林涛', memberCount: 3, status: 1 },
  { id: 12, name: '人力资源部', code: 'HR', parentId: 1, level: 2, leaderName: '黄婷', memberCount: 3, status: 1 },
  { id: 13, name: '财务部', code: 'FN', parentId: 1, level: 2, leaderName: '许明', memberCount: 3, status: 1 },
]

// 构建树形结构
export function buildDepartmentTree(list: MockDepartment[]): MockDepartment[] {
  const map = new Map<number, MockDepartment>()
  const roots: MockDepartment[] = []

  list.forEach(d => map.set(d.id, { ...d, children: [] }))
  map.forEach(d => {
    if (d.parentId && map.has(d.parentId)) {
      map.get(d.parentId)!.children!.push(d)
    } else if (!d.parentId) {
      roots.push(d)
    }
  })
  return roots
}

export const departmentTree = buildDepartmentTree(mockDepartments)
