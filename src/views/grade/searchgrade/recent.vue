<script setup>
import { onMounted, ref } from 'vue'
import {getRecentGrades} from '@/views/grade/api.js'
// 存储的用户名
const storageUserName = ref('张三')
// 月考成绩数据
const examData = ref([
  {
    id: 0,
    examName: ' ',
    date: ' ',
    chinese: 0,
    math: 0,
    english: 0,
    physics: 0,
    chemistry: 0,
    biology: 0,
    total: 0,
    classRank: 0,
    gradeRank: 0
  }
])

// 平均分计算
const averageScores =ref({
  chinese: 0,
  math: 0,
  english: 0,
  physics: 0,
  chemistry: 0,
  biology: 0,
  total: 0
})
//完成登陆之后再来完善
//获取成绩
const getRecentGrade = async (id) => {
  
    const response = await getRecentGrades(id);
    examData.value = response.data.examData;
    averageScores.value = response.data.averageScores;
}

// 调用获取成绩函数
onMounted(() => {
  //获取strog内存贮的userId
  var id = localStorage.getItem('userID')
  getRecentGrade(id);
  //获取storage内存放的user
  storageUserName.value = JSON.parse(localStorage.getItem('loginUser'))
})
</script>

<template>
  <div class="monthly-exam-results">
    <el-card class="results-card">
      <template #header>
        <div class="card-header">
          <!-- 完成登陆功能之后添加修改用户名的逻辑 -->
          <span >{{storageUserName}}同学月考成绩</span>
        </div>
      </template>
      
      <div class="results-content">
        <!-- 成绩表格 -->
        <el-table 
          :data="examData" 
          style="width: 100%" 
          :default-sort="{ prop: 'date', order: 'ascending' }"
          stripe
          border
        >
          <el-table-column prop="examName" label="考试名称" min-width="180" />
          <el-table-column prop="date" label="考试日期" sortable width="120" align="center" />
          <el-table-column prop="chinese" label="语文" width="80" align="center" />
          <el-table-column prop="math" label="数学" width="80" align="center" />
          <el-table-column prop="english" label="英语" width="80" align="center" />
          <el-table-column prop="physics" label="物理" width="80" align="center" />
          <el-table-column prop="chemistry" label="化学" width="80" align="center" />
          <el-table-column prop="biology" label="生物" width="80" align="center" />
          <el-table-column prop="total" label="总分" width="80" align="center" sortable>
            <template #default="scope">
              <span class="total-score">{{ scope.row.total }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="classRank" label="班级排名" width="100" align="center" sortable />
          <el-table-column prop="gradeRank" label="年级排名" width="100" align="center" sortable />
        </el-table>

        <!-- 平均分展示 -->
        <div class="average-scores">
          <h3>各科平均分</h3>
          <el-row :gutter="20" style="margin-top: 15px;">
            <el-col :span="3">
              <el-statistic title="语文" :value="averageScores.chinese" :precision="1" />
            </el-col>
            <el-col :span="3">
              <el-statistic title="数学" :value="averageScores.math" :precision="1" />
            </el-col>
            <el-col :span="3">
              <el-statistic title="英语" :value="averageScores.english" :precision="1" />
            </el-col>
            <el-col :span="3">
              <el-statistic title="物理" :value="averageScores.physics" :precision="1" />
            </el-col>
            <el-col :span="3">
              <el-statistic title="化学" :value="averageScores.chemistry" :precision="1" />
            </el-col>
            <el-col :span="3">
              <el-statistic title="生物" :value="averageScores.biology" :precision="1" />
            </el-col>
            <el-col :span="4">
              <el-statistic title="总分平均" :value="averageScores.total" :precision="1" />
            </el-col>
          </el-row>
        </div>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.monthly-exam-results {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100%;
}

.results-card {
  max-width: 1200px;
  margin: 0 auto;
}

.card-header {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.total-score {
  font-weight: bold;
  color: #e64545;
}

.average-scores {
  margin-top: 30px;
  padding: 20px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background-color: #fff;
}

.average-scores h3 {
  margin: 0;
  color: #333;
}
</style>