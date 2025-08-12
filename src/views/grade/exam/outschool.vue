<script setup>
import { ref,computed, onMounted } from 'vue'
import {getOutSchoolCompetitionGrades} from '@/views/grade/api.js'
const use = JSON.parse(localStorage.getItem('loginUser'))

// 校外竞赛成绩数据
const competitionData = ref([
  {
    id: 0,
    competitionName: '',
    level: '',
    date: '',
    subject: '',
    award: '',
    score: 0,
    participants: 0,
    rank: 0
  }
])
//完成登陆功能之后进行完善
//获取数据 
const getOutAwards = async (id) => {
  competitionData.value = (await getOutSchoolCompetitionGrades(id)).data;
}
onMounted(() => {
  //获取存储在storage中的用户id
  var id = localStorage.getItem('userId')
  getOutAwards(id);
})
// 竞赛统计（前端计算）
const competitionStats = computed(() => {
  const stats = {
    total: competitionData.value.length,
    national: 0,
    provincial: 0,
    municipal: 0,
    gold: 0,
    silver: 0,
    bronze: 0,
    firstPrize: 0,
    secondPrize: 0,
    specialPrize: 0
  }
  
  competitionData.value.forEach(item => {
    // 统计竞赛级别
    switch (item.level) {
      case '国家级':
        stats.national++
        break
      case '省级':
        stats.provincial++
        break
      case '市级':
        stats.municipal++
        break
    }
    
    // 统计奖项
    switch (item.award) {
      case '金牌':
        stats.gold++
        break
      case '银牌':
        stats.silver++
        break
      case '铜牌':
        stats.bronze++
        break
      case '特等奖':
        stats.specialPrize++
        break
      case '一等奖':
        stats.firstPrize++
        break
      case '二等奖':
        stats.secondPrize++
        break
    }
  })
  
  return stats
})

// 获取奖项颜色
const getAwardColor = (award) => {
  const colors = {
    '金牌': '#FFD700',
    '银牌': '#C0C0C0',
    '铜牌': '#CD7F32',
    '特等奖': '#9900FF',
    '一等奖': '#FF6600',
    '二等奖': '#0099FF'
  }
  return colors[award] || '#666666'
}

// 获取竞赛级别标签类型
const getLevelType = (level) => {
  const types = {
    '国家级': 'danger',
    '省级': 'warning',
    '市级': 'success'
  }
  return types[level] || 'info'
}
</script>

<template>
  <div class="outschool-competition">
    <div class="header-section">
      <h1>{{use}}同学校外竞赛成绩</h1>
      <p>展示在各类校外竞赛中的优异表现</p>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-container">
      <el-row :gutter="20">
        <el-col :span="4">
          <div class="stat-card">
            <div class="stat-value">{{ competitionStats.total }}</div>
            <div class="stat-label">参赛总数</div>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="stat-card">
            <div class="stat-value gold">{{ competitionStats.gold + competitionStats.specialPrize }}</div>
            <div class="stat-label">顶级奖项</div>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="stat-card">
            <div class="stat-value silver">{{ competitionStats.silver + competitionStats.firstPrize }}</div>
            <div class="stat-label">一等奖项</div>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="stat-card">
            <div class="stat-value bronze">{{ competitionStats.bronze + competitionStats.secondPrize }}</div>
            <div class="stat-label">二等奖项</div>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="stat-card">
            <div class="stat-value">{{ competitionStats.national }}</div>
            <div class="stat-label">国家级竞赛</div>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="stat-card">
            <div class="stat-value">{{ competitionStats.provincial }}</div>
            <div class="stat-label">省级竞赛</div>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 竞赛列表 -->
    <div class="competition-list">
      <el-timeline>
        <el-timeline-item
          v-for="(competition, index) in competitionData"
          :key="competition.id"
          :timestamp="competition.date"
          placement="top"
          :color="getAwardColor(competition.award)"
        >
          <el-card class="competition-card">
            <h3>{{ competition.competitionName }}</h3>
            <div class="competition-details">
              <el-tag :type="getLevelType(competition.level)" effect="dark">
                {{ competition.level }}
              </el-tag>
              <el-tag type="info">{{ competition.subject }}</el-tag>
              <el-tag :color="getAwardColor(competition.award)" effect="dark">
                {{ competition.award }}
              </el-tag>
            </div>
            <div class="competition-stats">
              <span>成绩: <strong>{{ competition.score }}</strong></span>
              <span>排名: <strong>{{ competition.rank }}/{{ competition.participants }}</strong></span>
            </div>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<style scoped>
.outschool-competition {
  padding: 20px 40px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf5 100%);
  min-height: 100%;
}

.header-section {
  text-align: center;
  margin-bottom: 30px;
}

.header-section h1 {
  font-size: 28px;
  color: #333;
  margin-bottom: 10px;
}

.header-section p {
  font-size: 16px;
  color: #666;
}

.stats-container {
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 5px;
  color: #409eff;
}

.stat-value.gold {
  color: #FFD700;
}

.stat-value.silver {
  color: #C0C0C0;
}

.stat-value.bronze {
  color: #CD7F32;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.competition-list {
  background: white;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.competition-card {
  margin-bottom: 10px;
}

.competition-card h3 {
  margin-top: 0;
  color: #333;
}

.competition-details {
  margin: 15px 0;
}

.competition-details .el-tag {
  margin-right: 10px;
}

.competition-stats {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #666;
}

.competition-stats strong {
  color: #333;
}
</style>