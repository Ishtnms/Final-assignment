<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { login } from './api.js'

const router = useRouter()
const loginForm = ref({
  username: '',
  password: ''
})

const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 15, message: '用户名长度应在3到15个字符之间', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度应在6到20个字符之间', trigger: 'blur' }
  ]
})

const loading = ref(false)
const formRef = ref()

const handleLogin = async () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      
      try {
        // 调用登录API
        const response = await login(loginForm.value)
        
        if (response.code === 1) {
          // 登录成功
          const { token, user ,userId } = response.data
          
          // 存储token和用户信息
          localStorage.setItem('token', token)
          localStorage.setItem('loginUser', JSON.stringify(user))
          localStorage.setItem('userId', userId)
          
          ElMessage.success('登录成功')
          
          // 登录成功后跳转到主页面
          router.push('/')
        } else {
          // 登录失败
          ElMessage.error(response.message || '登录失败')
          loginForm.value.username = ''
          loginForm.value.password = ''
        }
      } catch (error) {
        // 网络错误或其他异常
        ElMessage.error('登录请求失败，请稍后重试')
        console.error('登录错误:', error)
      } finally {
        loading.value = false
      }
    }
  })
}

// 返回主页函数
const goHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="login-container">
    <el-button class="home-button" @click="goHome">
      <el-icon><ArrowLeft /></el-icon>
      返回主页
    </el-button>
    <div class="login-box">
      <div class="login-form">
        <h2>用户登录</h2>
        <el-form 
          ref="formRef"
          :model="loginForm" 
          :rules="rules"
          label-width="80px"
        >
          <el-form-item label="用户名" prop="username">
            <el-input 
              v-model="loginForm.username" 
              placeholder="请输入用户名" 
              clearable
            />
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input 
              v-model="loginForm.password" 
              type="password" 
              placeholder="请输入密码" 
              show-password
            />
          </el-form-item>
          <el-form-item class="button-group">
            <el-button 
              type="primary" 
              @click="handleLogin" 
              :loading="loading"
              style="width: 100%"
            >
              {{ loading ? '登录中...' : '登录' }}
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #55f883 0%, #764ba2 100%);
  background-size: cover;
  padding: 20px;
  position: relative;
}

.home-button {
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  backdrop-filter: blur(10px);
}

.home-button:hover {
  background: rgba(255, 255, 255, 0.3);
}

.login-box {
  width: 100%;
  max-width: 450px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.login-form h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 28px;
  font-weight: bold;
}

.el-form-item {
  margin-bottom: 25px;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 30px;
}

.button-group .el-button {
  height: 45px;
  font-size: 16px;
  border-radius: 6px;
}

.el-button--primary {
  background: linear-gradient(to right, #667eea, #764ba2);
  border: none;
}
</style>