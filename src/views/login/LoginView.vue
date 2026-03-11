<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1>员工积分管理系统</h1>
        <p>请使用测试账号登录</p>
      </div>

      <!-- 登录表单 -->
      <el-form ref="formRef" :model="form" :rules="rules" label-width="0" size="large" @keyup.enter="handleLogin">
        <el-form-item prop="username">
          <el-input v-model="form.username" placeholder="请输入账号" prefix-icon="User" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="form.password" placeholder="请输入密码" prefix-icon="Lock" type="password" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" style="width: 100%" @click="handleLogin">
            登 录
          </el-button>
        </el-form-item>
      </el-form>

      <!-- 测试账号提示 -->
      <div class="account-hint">
        <div class="hint-title">测试账号</div>
        <div class="hint-accounts">
          <div class="hint-item" @click="fillAccount('admin', 'admin123')">
            <el-tag type="warning" size="small">管理员</el-tag>
            <span class="hint-text">admin / admin123</span>
            <span class="hint-desc">全部功能权限</span>
          </div>
          <div class="hint-item" @click="fillAccount('user', 'user123')">
            <el-tag type="success" size="small">员 工</el-tag>
            <span class="hint-text">user / user123</span>
            <span class="hint-desc">积分录入、查看排名</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const authStore = useAuthStore()
const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({ username: '', password: '' })

const rules: FormRules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

function fillAccount(username: string, password: string) {
  form.username = username
  form.password = password
}

async function handleLogin() {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return

    loading.value = true
    // 模拟登录延迟
    setTimeout(() => {
      const error = authStore.loginByAccount(form.username, form.password)
      loading.value = false
      if (error) {
        ElMessage.error(error)
      } else {
        ElMessage.success(`欢迎回来，${authStore.userInfo?.name}`)
        router.push('/')
      }
    }, 500)
  })
}
</script>

<style scoped lang="scss">
.login-container {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #6366f1 100%);
}

.login-card {
  background: #fff;
  border-radius: 16px;
  padding: 48px;
  width: 420px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 36px;

  h1 {
    font-size: 24px;
    color: #303133;
    margin-bottom: 8px;
  }

  p {
    color: #909399;
    font-size: 14px;
  }
}

.account-hint {
  margin-top: 8px;
  padding-top: 20px;
  border-top: 1px solid #f0f2f5;
}

.hint-title {
  font-size: 13px;
  color: #909399;
  margin-bottom: 12px;
}

.hint-accounts {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.hint-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: #f5f7fa;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #eff6ff;
  }
}

.hint-text {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  font-family: 'Courier New', monospace;
}

.hint-desc {
  font-size: 12px;
  color: #909399;
  margin-left: auto;
}
</style>
