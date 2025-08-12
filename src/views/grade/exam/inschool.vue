<script setup>
import { ref,computed, onMounted } from 'vue'
import {getInSchoolCompetitionGrades} from '@/views/grade/api.js'

const use = JSON.parse(localStorage.getItem('loginUser'))

// 校内竞赛成绩数据
const competitionData = ref([
  {
    id: 0,
    competitionName: '',
    date: '',
    subject: '',
    award: '',
    score: 0,
    participants: 0,
    rank: 0
  }
])

// 奖项统计
const awardStats = computed(() => {
  const stats = {
    firstPrize: 0,
    secondPrize: 0,
    thirdPrize: 0
  }
  
  competitionData.value.forEach(item => {
    switch (item.award) {
      case '一等奖':
        stats.firstPrize++
        break
      case '二等奖':
        stats.secondPrize++
        break
      case '三等奖':
        stats.thirdPrize++
        break
    }
  })
  
  return stats
})
//获取其中奖情况
const getAwardStats = async(id) =>{
       competitionData.value = (await getInSchoolCompetitionGrades(id)).data;
       console.log(competitionData.value)
}
onMounted(() => {
  //获取存储在storage中的用户id
  var id = localStorage.getItem('userId')
  getAwardStats(id) 
})
</script>

<template>
  <div class="competition-results">
    <el-card class="results-card">
      <template #header>
        <div class="card-header">
          <span>{{use}}同学校内竞赛成绩</span>
        </div>
      </template>
      
      <div class="results-content">
        <!-- 奖项统计 -->
        <div class="award-stats">
          <el-row :gutter="20">
            <el-col :span="8">
              <el-statistic title="一等奖" :value="awardStats.firstPrize" suffix="项" />
            </el-col>
            <el-col :span="8">
              <el-statistic title="二等奖" :value="awardStats.secondPrize" suffix="项" />
            </el-col>
            <el-col :span="8">
              <el-statistic title="三等奖" :value="awardStats.thirdPrize" suffix="项" />
            </el-col>
          </el-row>
        </div>

        <!-- 竞赛成绩表格 -->
        <el-table 
          :data="competitionData" 
          style="width: 100%; margin-top: 30px;"
          stripe
          border
        >
          <el-table-column prop="competitionName" label="竞赛名称" min-width="150" />
          <el-table-column prop="date" label="竞赛日期" width="120" align="center" />
          <el-table-column prop="subject" label="学科" width="80" align="center" />
          <el-table-column prop="score" label="成绩" width="80" align="center" />
          <el-table-column prop="participants" label="参赛人数" width="100" align="center" />
          <el-table-column prop="rank" label="排名" width="80" align="center" />
          <el-table-column prop="award" label="获奖等级" width="100" align="center">
            <template #default="scope">
              <el-tag 
                :type="getAwardType(scope.row.award)"
                effect="dark"
              >
                {{ scope.row.award }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
// 根据获奖等级返回标签类型
function getAwardType(award) {
  switch (award) {
    case '一等奖':
      return 'success'
    case '二等奖':
      return 'warning'
    case '三等奖':
      return 'info'
    default:
      return 'info'
  }
}
</script>

<style scoped>
.competition-results {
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

.award-stats {
  padding: 20px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background-color: #fff;
}
</style>