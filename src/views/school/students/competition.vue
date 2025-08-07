<script setup>
import { onMounted, ref, computed} from 'vue'
import {getStudentCompetitions} from '@/views/school/api.js'

// 学校数据（包含奖项数量）
const schools = ref([
 
])

// 统计数据
const stats = ref({
  totalAwards: 137,
  nationalAwards: 7,
  provincialAwards: 48,
  municipalAwards: 82
})
//获取数据
onMounted(async () => { 
  
 const result = (await getStudentCompetitions()).data;
 console.log(result)
 schools.value = result.school;
 stats.value = result.totle;
 sortedSchools.value = [...schools.value].sort((a, b) => b.awardCount - a.awardCount)
})
// 按奖项总数排序
// const sortedSchools = ref([])
// sortedSchools.value = [...schools.value].sort((a, b) => b.awardCount - a.awardCount)
const sortedSchools = computed(() => {
  return [...schools.value].sort((a, b) => b.awardCount - a.awardCount)
})
// 获取排名标签类型
const getRankType = (rank) => {
  switch (rank) {
    case 1:
      return 'danger' // 第一名 - 红色
    case 2:
      return 'warning' // 第二名 - 橙色
    case 3:
      return 'success' // 第三名 - 绿色
    default:
      return 'info' // 其他 - 灰色
  }
}
</script>

<template>
  <div class="awards-page">
    <!-- 统计卡片 -->
    <div class="stats-section">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon">
                <el-icon color="#409eff" size="30">
                  <Trophy />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ stats.totalAwards }}</div>
                <div class="stat-label">总奖项数</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon">
                <el-icon color="#ff6600" size="30">
                  <Star />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ stats.nationalAwards }}</div>
                <div class="stat-label">国家级奖项</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon">
                <el-icon color="#ffcc00" size="30">
                  <Medal />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ stats.provincialAwards }}</div>
                <div class="stat-label">省级奖项</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon">
                <el-icon color="#00cc66" size="30">
                  <Collection />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ stats.municipalAwards }}</div>
                <div class="stat-label">市级奖项</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 学校奖项排名 -->
    <div class="schools-ranking-section">
      <el-card>
        <template #header>
          <div class="card-header">
            <span>各学校教师奖项排名</span>
          </div>
        </template>
        <el-table :data="sortedSchools" style="width: 100%" stripe>
          <el-table-column type="index" label="排名" width="80" align="center">
            <template #default="scope">
              <el-tag :type="getRankType(scope.$index + 1)" effect="dark">
                {{ scope.$index + 1 }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="学校名称" min-width="180">
            <template #default="scope">
              <div class="school-info">
                <img :src="scope.row.logo" :alt="scope.row.name" class="school-logo" />
                <span>{{ scope.row.name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="province" label="所在地区" width="120" align="center" />
          <el-table-column prop="teachers" label="教师人数" width="120" align="center" />
          <el-table-column prop="awardCount" label="获奖总数" width="120" align="center">
            <template #default="scope">
              <el-tag type="success">{{ scope.row.awardCount }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="各级别奖项" min-width="200">
            <template #default="scope">
              <el-tag type="danger" size="small" style="margin-right: 5px;">
                国家级: {{ scope.row.national }}
              </el-tag>
              <el-tag type="warning" size="small" style="margin-right: 5px;">
                省级: {{ scope.row.provincial }}
              </el-tag>
              <el-tag type="success" size="small">
                市级: {{ scope.row.municipal }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
  </div>
</template>

<style scoped>
.awards-page {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100%;
}

.stats-section {
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.15);
}

.stat-content {
  display: flex;
  align-items: center;
}

.stat-icon {
  margin-right: 15px;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

.schools-ranking-section {
  margin-bottom: 20px;
}

.card-header {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.school-info {
  display: flex;
  align-items: center;
}

.school-logo {
  width: 30px;
  height: 30px;
  margin-right: 10px;
  object-fit: contain;
}
</style>