import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type RoleType = 'super_admin' | 'dept_admin' | 'employee'

export interface AccountInfo {
  username: string
  password: string
  role: RoleType
  name: string
  employeeNo: string
  department: string
}

// 测试账号
export const testAccounts: AccountInfo[] = [
  { username: 'admin', password: 'admin123', role: 'super_admin', name: '张伟', employeeNo: 'EMP001', department: '总公司' },
  { username: 'user', password: 'user123', role: 'employee', name: '王磊', employeeNo: 'EMP010', department: '前端组' },
]

const roleNameMap: Record<RoleType, string> = {
  super_admin: '超级管理员',
  dept_admin: '部门管理员',
  employee: '普通员工',
}

export const useAuthStore = defineStore('auth', () => {
  const role = ref<RoleType | null>((localStorage.getItem('userRole') as RoleType) || null)
  const currentAccount = ref<AccountInfo | null>(
    localStorage.getItem('userAccount') ? JSON.parse(localStorage.getItem('userAccount')!) : null
  )

  const isLoggedIn = computed(() => !!role.value)
  const roleName = computed(() => (role.value ? roleNameMap[role.value] : ''))
  const userInfo = computed(() =>
    currentAccount.value
      ? { name: currentAccount.value.name, employeeNo: currentAccount.value.employeeNo, department: currentAccount.value.department }
      : null
  )

  function loginByAccount(username: string, password: string): string | null {
    const account = testAccounts.find(a => a.username === username && a.password === password)
    if (!account) return '账号或密码错误'
    role.value = account.role
    currentAccount.value = account
    localStorage.setItem('userRole', account.role)
    localStorage.setItem('userAccount', JSON.stringify(account))
    return null
  }

  function loginByRole(r: RoleType) {
    const account = testAccounts.find(a => a.role === r) || testAccounts[0]
    role.value = r
    currentAccount.value = account
    localStorage.setItem('userRole', r)
    localStorage.setItem('userAccount', JSON.stringify(account))
  }

  function logout() {
    role.value = null
    currentAccount.value = null
    localStorage.removeItem('userRole')
    localStorage.removeItem('userAccount')
  }

  function hasRole(requiredRoles: RoleType[]) {
    return role.value ? requiredRoles.includes(role.value) : false
  }

  function isAdmin() {
    return hasRole(['super_admin', 'dept_admin'])
  }

  return { role, currentAccount, isLoggedIn, roleName, userInfo, loginByAccount, loginByRole, logout, hasRole, isAdmin }
})
