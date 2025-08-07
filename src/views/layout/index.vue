<script setup>
import { useRouter } from 'vue-router'
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { ElMessageBox } from 'element-plus'

const router = useRouter()

// 登录状态
const isLoggedIn = ref(false)
const currentUser = ref({})

// 检查登录状态
const checkLoginStatus = () => {
  const token = localStorage.getItem('token')
  const user = localStorage.getItem('loginUser')
  if (token && user) {
    currentUser.value = JSON.parse(user)
    isLoggedIn.value = true
  } else {
    isLoggedIn.value = false
    currentUser.value = {}
  }
}

// 登录/登出功能
const handleLoginClick = async () => {
  if (isLoggedIn.value) {
    // 登出确认
    ElMessageBox.confirm(
      '确定要退出登录吗？',
      '退出登录',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    ).then(() => {
      
        // 清除本地存储
        localStorage.removeItem('token')
        localStorage.removeItem('loginUser')
        currentUser.value = {}
        isLoggedIn.value = false
        router.push('/login')
        ElMessageBox.alert('已成功退出登录', '提示', {
          confirmButtonText: '确定',
          type: 'success',
        })
    })
  } else {
    // 登录
    router.push('/login')
  }
}

// 页面加载时检查登录状态
onMounted(() => {
  checkLoginStatus()
  
  initParticles()
  window.addEventListener('resize', handleResize)
})

//背景js代码
const canvasRef = ref(null)
let animationId = null
let particles = []
const particleCount = 80

// 初始化粒子系统
const initParticles = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const width = window.innerWidth
  const height = window.innerHeight
  
  canvas.width = width
  canvas.height = height
  
  // 创建粒子
  particles = []
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.2 + 0.5,
      opacity: Math.random() * 0.4 + 0.1
    })
  }
  
  animateParticles(ctx, width, height)
}

// 粒子动画
const animateParticles = (ctx, width, height) => {
  // 创建渐变背景
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, 'rgba(0, 15, 30, 0.9)')
  gradient.addColorStop(1, 'rgba(0, 30, 60, 0.85)')
  
  // 绘制背景
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)
  
  // 绘制连接线
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x
      const dy = particles[i].y - particles[j].y
      const distance = Math.sqrt(dx * dx + dy * dy)
      
      if (distance < 120) {
        const opacity = (1 - distance / 120) * 0.15
        ctx.beginPath()
        ctx.moveTo(particles[i].x, particles[i].y)
        ctx.lineTo(particles[j].x, particles[j].y)
        ctx.strokeStyle = `rgba(64, 158, 255, ${opacity})`
        ctx.lineWidth = 0.7
        ctx.stroke()
      }
    }
  }
  
  // 更新和绘制粒子
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]
    
    // 更新位置
    p.x += p.vx
    p.y += p.vy
    
    // 边界检查
    if (p.x < 0 || p.x > width) p.vx *= -1
    if (p.y < 0 || p.y > height) p.vy *= -1
    
    // 绘制粒子
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(100, 181, 246, ${p.opacity})`
    ctx.fill()
  }
  
  animationId = requestAnimationFrame(() => animateParticles(ctx, width, height))
}

// 窗口大小调整
const handleResize = () => {
  initParticles()
}

onBeforeUnmount(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', handleResize)
})

</script>

<template>
  <div class="common-layout">
    <canvas ref="canvasRef" class="background-canvas"></canvas>
    <el-container class="content">
      <!-- Header 区域 -->
           <el-header class="header">
        <span class="title">教育管理系统</span>
        <div v-if="isLoggedIn" class="user-info">
          <el-button class="login-button" type="primary" @click="handleLoginClick">{{ currentUser.name }} (退出)</el-button>
        </div>
        <el-button v-else class="login-button" type="primary" @click="handleLoginClick">登录</el-button>
      </el-header>
      
      <el-container>
        <el-scrollbar height="730px">
       <el-main>
      
      <div class="image-container">
        <div class="left-section">
         <a href='/school/schoolHome' class="function"><img src="\images\indexImg\pexels-johny-rebel-the-explorer-panda-114076-357271.jpg" class="big-image"/></a>
         <div class="small-image">
           <a href="/grade" class="function"><img src="\images\indexImg\passed_exam_icon_175718.png"/></a>
           <a href="/test" class="function"><img src="\images\indexImg\mathematics_87612.png"/></a>
          </div>
        </div>
          <div class="right-section">
            <div class="small-image">
              <a href="/activity" class="function"><img src="\images\indexImg\hobbies_hobby_activity_lifestyle_free_time_icon_142248.png"/></a>
              <a href="/community" class="function"><img src="\images\indexImg\bubble_chat_communication_interaction_online_chat_icon_127239.png"/></a>
            </div>
            <a href="/policy" class="function"><img src="\images\indexImg\pexels-olly-3760067.jpg" class="big-image"/></a>
          </div>
        </div>
      
       </el-main>
       </el-scrollbar> 
       <el-footer class="footer">教育管理系统 ©2025</el-footer>
      </el-container>
      
    </el-container>
  </div>
  
</template>

<style scoped>
/* 容器样式*/
.el-container {
  flex: 1; /* 使 .el-container 占据所有可用空间 */
}
/* 背景样式 */
.background-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

.content {
  position: relative;
  background: transparent;
  display: flex;
  flex-direction: column;
  height: 100vh;
}
/* 搜索栏 */
.header {
  background: rgba(0, 40, 30, 0.75);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid rgba(0, 170, 120, 0.3);
}

.title {
  color: #d0f0e0;
  font-size: 40px;
  font-family: 楷体;
  line-height: 60px;
  font-weight: bolder;
  text-shadow: 0 0 8px rgba(0, 208, 114, 0.5);
}
/*  登录按钮 */
.login-button {
 height: 40px;
  font-size: 16px;
  background: rgba(0, 100, 80, 0.3);
  border: 1px solid rgba(0, 170, 120, 0.5);
  color: #d0f0e0;
  border-radius: 4px;
  transition: all 0.3s ease;
}
.login-button:hover {
  background: rgba(0, 150, 120, 0.5);
  border-color: rgba(0, 208, 114, 0.8);
  box-shadow: 0 0 12px rgba(0, 170, 120, 0.4);
  color: white;
}

.aside {
  width: 220px;
  border-right: 1px solid #ccc;
  height: 730px;
}

/* 导航的css */
.el-main {
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center;      /* 垂直居中 */
}

.image-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 60%;
  height: auto;
  padding: 10px;
  box-sizing: border-box;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(0, 170, 120, 0.2);
}

.left-section,
.right-section {
  display: flex;
  flex-direction: column;
  width: 48%; /* 调整左右区域宽度 */
}

/* 左侧布局 */
.left-section .big-image {
  width: 100%;
  height: 40vh; /* 大图高度 */
  object-fit: cover;
  transition: transform 0.3s ease;
}

.left-section .small-image {
  display: flex;
  justify-content: space-between;
  height: 20vh; /* 小图高度 */
}

.left-section .small-image img {
  width: 49%; /* 每个小图占一半宽度，留出间隙 */
  height: 100%;
  object-fit: cover;
}

/* 右侧布局 */
.right-section .small-image {
  display: flex;
  justify-content: space-between;
  height: 20vh; /* 小图高度 */
  margin-bottom: 10px;
}

.right-section .small-image img {
  width: 49%; /* 每个小图占一半宽度，留出间隙 */
  height: 100%;
  object-fit: cover;
}

.right-section .big-image {
  width: 100%;
  height: 40vh; /* 大图高度 */
  object-fit: cover;
  transition: transform 0.3s ease;
}
/* 小图片容器链接样式 */
.small-image a.function {
  display: block; /* 或 flex，视情况而定 */
  width: 100%;
  height: 100%;
}

.small-image a.function img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 可选：裁剪图片以适应容器 */
}

/* 图片放大效果 */
.small-image a.function img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.small-image a.function:hover img {
  transform: scale(1.05);
}

/* 大图悬停放大 */
.left-section .big-image,
.right-section .big-image {
  width: 100%;
  height: 40vh;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.left-section .big-image:hover,
.right-section .big-image:hover {
  transform: scale(1.03);
}
/* footer 样式 */
.footer {
   background: rgba(0, 40, 30, 0.75);
  color: #a0d8c0;
  text-align: center;
  line-height: 60px;
  font-size: 14px;
  border-top: 1px solid rgba(0, 170, 120, 0.3);
  margin-top: auto; /* 将footer推到底部 */
}
/* 用户信息样式 */
.user-info {
  color: #d0f0e0;
  font-size: 16px;
}

</style>