export interface MockUser {
  id: number
  employeeNo: string
  name: string
  departmentId: number
  departmentName: string
  position: string
  rankLevel: string
  hireDate: string
  status: number // 1在职 2冻结 3离职
  totalPoints: number
  phone?: string
  email?: string
}

export const mockUsers: MockUser[] = [
  { id: 1, employeeNo: 'EMP001', name: '张伟', departmentId: 1, departmentName: '总公司', position: '总经理', rankLevel: 'M4', hireDate: '2018-03-15', status: 1, totalPoints: 520, phone: '13800001001', email: 'zhangwei@company.com' },
  { id: 2, employeeNo: 'EMP002', name: '李娜', departmentId: 2, departmentName: '技术研发部', position: '技术总监', rankLevel: 'M3', hireDate: '2019-06-01', status: 1, totalPoints: 456, phone: '13800001002', email: 'lina@company.com' },
  { id: 3, employeeNo: 'EMP003', name: '王磊', departmentId: 3, departmentName: '前端组', position: '前端负责人', rankLevel: 'P7', hireDate: '2020-01-10', status: 1, totalPoints: 388, phone: '13800001003' },
  { id: 4, employeeNo: 'EMP004', name: '赵敏', departmentId: 4, departmentName: '后端组', position: '后端负责人', rankLevel: 'P7', hireDate: '2019-09-15', status: 1, totalPoints: 412, phone: '13800001004' },
  { id: 5, employeeNo: 'EMP005', name: '周杰', departmentId: 5, departmentName: '测试组', position: '测试负责人', rankLevel: 'P6', hireDate: '2020-04-20', status: 1, totalPoints: 298, phone: '13800001005' },
  { id: 6, employeeNo: 'EMP006', name: '孙芳', departmentId: 6, departmentName: '产品设计部', position: '产品总监', rankLevel: 'M3', hireDate: '2019-03-01', status: 1, totalPoints: 476, phone: '13800001006' },
  { id: 7, employeeNo: 'EMP007', name: '吴强', departmentId: 7, departmentName: '产品组', position: '高级产品经理', rankLevel: 'P6', hireDate: '2020-07-12', status: 1, totalPoints: 342, phone: '13800001007' },
  { id: 8, employeeNo: 'EMP008', name: '郑丽', departmentId: 8, departmentName: '设计组', position: 'UI设计师', rankLevel: 'P5', hireDate: '2021-02-28', status: 1, totalPoints: 265, phone: '13800001008' },
  { id: 9, employeeNo: 'EMP009', name: '钱进', departmentId: 9, departmentName: '市场营销部', position: '市场总监', rankLevel: 'M3', hireDate: '2019-11-05', status: 1, totalPoints: 398, phone: '13800001009' },
  { id: 10, employeeNo: 'EMP010', name: '陈晨', departmentId: 10, departmentName: '品牌组', position: '品牌经理', rankLevel: 'P6', hireDate: '2020-09-01', status: 1, totalPoints: 312, phone: '13800001010' },
  { id: 11, employeeNo: 'EMP011', name: '林涛', departmentId: 11, departmentName: '运营组', position: '运营经理', rankLevel: 'P6', hireDate: '2021-01-15', status: 1, totalPoints: 278, phone: '13800001011' },
  { id: 12, employeeNo: 'EMP012', name: '黄婷', departmentId: 12, departmentName: '人力资源部', position: 'HR总监', rankLevel: 'M3', hireDate: '2019-05-20', status: 1, totalPoints: 445, phone: '13800001012' },
  { id: 13, employeeNo: 'EMP013', name: '许明', departmentId: 13, departmentName: '财务部', position: '财务总监', rankLevel: 'M3', hireDate: '2018-08-10', status: 1, totalPoints: 402, phone: '13800001013' },
  { id: 14, employeeNo: 'EMP014', name: '何雪', departmentId: 3, departmentName: '前端组', position: '前端工程师', rankLevel: 'P5', hireDate: '2021-06-15', status: 1, totalPoints: 218, phone: '13800001014' },
  { id: 15, employeeNo: 'EMP015', name: '罗宇', departmentId: 3, departmentName: '前端组', position: '前端工程师', rankLevel: 'P5', hireDate: '2022-03-01', status: 1, totalPoints: 186, phone: '13800001015' },
  { id: 16, employeeNo: 'EMP016', name: '谢瑶', departmentId: 3, departmentName: '前端组', position: '前端实习生', rankLevel: 'P3', hireDate: '2025-09-01', status: 1, totalPoints: 45, phone: '13800001016' },
  { id: 17, employeeNo: 'EMP017', name: '韩飞', departmentId: 4, departmentName: '后端组', position: '后端工程师', rankLevel: 'P6', hireDate: '2020-11-20', status: 1, totalPoints: 356, phone: '13800001017' },
  { id: 18, employeeNo: 'EMP018', name: '唐馨', departmentId: 4, departmentName: '后端组', position: '后端工程师', rankLevel: 'P5', hireDate: '2021-08-10', status: 1, totalPoints: 234, phone: '13800001018' },
  { id: 19, employeeNo: 'EMP019', name: '冯军', departmentId: 4, departmentName: '后端组', position: '后端工程师', rankLevel: 'P5', hireDate: '2022-01-05', status: 2, totalPoints: 167, phone: '13800001019' },
  { id: 20, employeeNo: 'EMP020', name: '邓瑞', departmentId: 4, departmentName: '后端组', position: '后端工程师', rankLevel: 'P4', hireDate: '2023-04-15', status: 1, totalPoints: 98, phone: '13800001020' },
  { id: 21, employeeNo: 'EMP021', name: '曹颖', departmentId: 5, departmentName: '测试组', position: '测试工程师', rankLevel: 'P5', hireDate: '2021-03-20', status: 1, totalPoints: 245, phone: '13800001021' },
  { id: 22, employeeNo: 'EMP022', name: '彭涛', departmentId: 5, departmentName: '测试组', position: '测试工程师', rankLevel: 'P4', hireDate: '2022-06-01', status: 1, totalPoints: 156, phone: '13800001022' },
  { id: 23, employeeNo: 'EMP023', name: '蒋琳', departmentId: 7, departmentName: '产品组', position: '产品经理', rankLevel: 'P5', hireDate: '2021-09-15', status: 1, totalPoints: 267, phone: '13800001023' },
  { id: 24, employeeNo: 'EMP024', name: '沈洋', departmentId: 7, departmentName: '产品组', position: '产品助理', rankLevel: 'P4', hireDate: '2023-01-10', status: 1, totalPoints: 112, phone: '13800001024' },
  { id: 25, employeeNo: 'EMP025', name: '魏霞', departmentId: 8, departmentName: '设计组', position: '交互设计师', rankLevel: 'P5', hireDate: '2021-11-01', status: 1, totalPoints: 223, phone: '13800001025' },
  { id: 26, employeeNo: 'EMP026', name: '朱刚', departmentId: 8, departmentName: '设计组', position: '视觉设计师', rankLevel: 'P4', hireDate: '2022-08-20', status: 3, totalPoints: 89, phone: '13800001026' },
  { id: 27, employeeNo: 'EMP027', name: '秦岩', departmentId: 10, departmentName: '品牌组', position: '品牌策划', rankLevel: 'P5', hireDate: '2021-05-10', status: 1, totalPoints: 198, phone: '13800001027' },
  { id: 28, employeeNo: 'EMP028', name: '范莉', departmentId: 10, departmentName: '品牌组', position: '文案编辑', rankLevel: 'P4', hireDate: '2022-10-15', status: 1, totalPoints: 145, phone: '13800001028' },
  { id: 29, employeeNo: 'EMP029', name: '方辉', departmentId: 11, departmentName: '运营组', position: '运营专员', rankLevel: 'P5', hireDate: '2021-07-20', status: 1, totalPoints: 234, phone: '13800001029' },
  { id: 30, employeeNo: 'EMP030', name: '石磊', departmentId: 11, departmentName: '运营组', position: '运营专员', rankLevel: 'P4', hireDate: '2023-02-01', status: 1, totalPoints: 87, phone: '13800001030' },
]
