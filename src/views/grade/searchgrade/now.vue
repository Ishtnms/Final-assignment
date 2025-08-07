<script setup>
import { onMounted, ref } from 'vue'
import { getGrade } from '@/views/grade/api.js'


// 成绩数据
const examResult = ref({
  name: '',
  examNumber: '',
  totalScore: 0,
  rank: 0,
  provinceRank: 0,
  subjectScores: [
    { subject: '', score: 0, fullScore: 0, rank: 0 },
    { subject: '', score: 0, fullScore: 0, rank: 0 },
    { subject: '', score: 0, fullScore: 0, rank: 0 },
    { subject: '', score: 0, fullScore: 0, rank: 0 },
    { subject: '', score: 0, fullScore: 0, rank: 0 },
    { subject: '', score: 0, fullScore: 0, rank: 0 }
  ]
})
//登陆功能完善之后完成
//获取考试成绩
const getNowGrade = async (id) => {
 
    const response = await getGrade(id)
    examResult.value = response.data
  
}
onMounted(() => {
  //获取storage内存贮的userId
  var id = localStorage.getItem('userID')
  getNowGrade(id)
})

// 获取成绩等级
const getScoreLevel = (score, fullScore) => {
  const percentage = score / fullScore
  if (percentage >= 0.9) return 'success'
  if (percentage >= 0.8) return 'primary'
  if (percentage >= 0.7) return 'warning'
  return 'danger'
}

// 获取成绩等级文字
const getScoreLevelText = (score, fullScore) => {
  const percentage = score / fullScore
  if (percentage >= 0.9) return '优秀'
  if (percentage >= 0.8) return '良好'
  if (percentage >= 0.7) return '中等'
  if (percentage >= 0.6) return '及格'
  return '不及格'
}
</script>

<template>
  <div class="exam-result">
    <el-card class="result-card">
      <template #header>
        <div class="card-header">
          <span>高考成绩查询结果</span>
        </div>
      </template>

      <div class="result-content">
        <!-- 考生基本信息 -->
        <el-descriptions class="student-info" title="考生信息" :column="4" border>
          <el-descriptions-item label="姓名">{{ examResult.name }}</el-descriptions-item>
          <el-descriptions-item label="准考证号">{{ examResult.examNumber }}</el-descriptions-item>
          <el-descriptions-item label="总分">
            <span class="total-score">{{ examResult.totalScore }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="省排名">
            <span class="rank">{{ examResult.provinceRank }}</span>
          </el-descriptions-item>
        </el-descriptions>

        <!-- 各科成绩表格 -->
        <el-table :data="examResult.subjectScores" class="score-table" border style="width: 100%; margin-top: 20px;">
          <el-table-column prop="subject" label="科目" width="100" align="center" />
          <el-table-column prop="score" label="成绩" width="100" align="center">
            <template #default="scope">
              <span class="subject-score">{{ scope.row.score }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="fullScore" label="满分" width="100" align="center" />
          <el-table-column prop="rank" label="全省排名" align="center">
            <template #default="scope">
              <span class="subject-rank">{{ scope.row.rank }}</span>
            </template>
          </el-table-column>
          <el-table-column label="等级" align="center">
            <template #default="scope">
              <el-tag :type="getScoreLevel(scope.row.score, scope.row.fullScore)" effect="dark">
                {{ getScoreLevelText(scope.row.score, scope.row.fullScore) }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>

        <!-- 成绩分析 -->
        <div class="score-analysis">
          <h3>成绩分析</h3>
          <el-row :gutter="20" style="margin-top: 15px;">
            <el-col :span="8">
              <el-statistic title="语文成绩" :value="examResult.subjectScores[0].score">
                <template #suffix>/{{ examResult.subjectScores[0].fullScore }}</template>
              </el-statistic>
            </el-col>
            <el-col :span="8">
              <el-statistic title="理科综合"
                :value="examResult.subjectScores[3].score + examResult.subjectScores[4].score + examResult.subjectScores[5].score">
                <template #suffix>/{{ examResult.subjectScores[3].fullScore + examResult.subjectScores[4].fullScore +
                  examResult.subjectScores[5].fullScore }}</template>
              </el-statistic>
            </el-col>
            <el-col :span="8">
              <el-statistic title="总分" :value="examResult.totalScore">
                <template #suffix>/750</template>
              </el-statistic>
            </el-col>
          </el-row>
        </div>

        <!-- 温馨提示 -->
        <div class="tips">
          <el-alert title="温馨提示" type="info" description="请妥善保管您的成绩信息，如对成绩有异议，请在规定时间内向相关部门提出复核申请。" show-icon />
        </div>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.exam-result {
  padding: 20px;
}

.result-card {
  max-width: 1000px;
  margin: 0 auto;
}

.card-header {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.total-score {
  font-size: 24px;
  font-weight: bold;
  color: #e64545;
}

.rank {
  font-size: 18px;
  font-weight: bold;
  color: #409eff;
}

.subject-score {
  font-weight: bold;
  color: #333;
}

.subject-rank {
  color: #666;
}

.score-analysis {
  margin-top: 30px;
  padding: 20px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background-color: #f5f7fa;
}

.score-analysis h3 {
  margin: 0;
  color: #333;
}

.tips {
  margin-top: 30px;
}
</style>