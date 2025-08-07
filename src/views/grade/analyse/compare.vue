<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

// 各科成绩数据
const examData = ref([
  {
    examName: '第一次月考',
    date: '2024-09-15',
    chinese: 118,
    math: 135,
    english: 128,
    physics: 85,
    chemistry: 80,
    biology: 78
  },
  {
    examName: '第二次月考',
    date: '2024-10-20',
    chinese: 122,
    math: 140,
    english: 132,
    physics: 88,
    chemistry: 85,
    biology: 82
  },
  {
    examName: '期中考试',
    date: '2024-11-10',
    chinese: 125,
    math: 138,
    english: 135,
    physics: 90,
    chemistry: 87,
    biology: 85
  },
  {
    examName: '第三次月考',
    date: '2024-11-25',
    chinese: 128,
    math: 142,
    english: 138,
    physics: 92,
    chemistry: 89,
    biology: 87
  },
  {
    examName: '第四次月考',
    date: '2024-12-30',
    chinese: 130,
    math: 145,
    english: 140,
    physics: 94,
    chemistry: 91,
    biology: 89
  }
])

// 计算张三同学各科平均成绩
const calculateAverage = () => {
  const subjects = ['chinese', 'math', 'english', 'physics', 'chemistry', 'biology']
  const averages = {}
  
  subjects.forEach(subject => {
    const sum = examData.value.reduce((acc, exam) => acc + exam[subject], 0)
    averages[subject] = Math.round(sum / examData.value.length)
  })
  
  return averages
}

// 张三的平均成绩
const zhangSanAverages = calculateAverage()

// 班级平均成绩（模拟数据）
const classAverages = {
  chinese: 115,
  math: 125,
  english: 120,
  physics: 78,
  chemistry: 75,
  biology: 72
}

const chartRef = ref(null)
let chartInstance = null

// 初始化雷达图
const initChart = () => {
  if (!chartRef.value) return
  
  chartInstance = echarts.init(chartRef.value)
  
  // 数据准备
  const subjects = ['语文', '数学', '英语', '物理', '化学', '生物']
  const zhangSanScores = [
    zhangSanAverages.chinese,
    zhangSanAverages.math,
    zhangSanAverages.english,
    zhangSanAverages.physics,
    zhangSanAverages.chemistry,
    zhangSanAverages.biology
  ]
  const classScores = [
    classAverages.chinese,
    classAverages.math,
    classAverages.english,
    classAverages.physics,
    classAverages.chemistry,
    classAverages.biology
  ]
  
  // 图表配置
  const option = {
    title: {
      text: '张三同学与班级平均成绩对比',
      left: 'center',
      textStyle: {
        fontSize: 20,
        fontWeight: 'bold'
      }
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      data: ['张三', '班级平均'],
      top: '10%'
    },
    radar: {
      indicator: [
        { name: '语文', max: 150 },
        { name: '数学', max: 150 },
        { name: '英语', max: 150 },
        { name: '物理', max: 100 },
        { name: '化学', max: 100 },
        { name: '生物', max: 100 }
      ],
      radius: '60%'
    },
    series: [
      {
        type: 'radar',
        tooltip: {
          trigger: 'item'
        },
        areaStyle: {},
        data: [
          {
            value: zhangSanScores,
            name: '张三',
            itemStyle: {
              color: '#409EFF'
            },
            lineStyle: {
              color: '#409EFF'
            }
          },
          {
            value: classScores,
            name: '班级平均',
            itemStyle: {
              color: '#E6A23C'
            },
            lineStyle: {
              color: '#E6A23C'
            }
          }
        ]
      }
    ]
  }
  
  chartInstance.setOption(option)
  
  // 监听窗口大小变化，自适应图表
  window.addEventListener('resize', () => {
    chartInstance.resize()
  })
}

// 页面加载完成后初始化图表
onMounted(() => {
  initChart()
})
</script>

<template>
  <div class="compare-analysis">
    <el-card class="analysis-card">
      <template #header>
        <div class="card-header">
          <span>学科能力对比分析</span>
        </div>
      </template>
      
      <div class="chart-container">
        <div ref="chartRef" class="chart"></div>
      </div>
      
      <div class="data-summary">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-card class="summary-card">
              <template #header>
                <div class="summary-header">张三同学各科平均成绩</div>
              </template>
              <div class="summary-content">
                <el-descriptions :column="3" border>
                  <el-descriptions-item label="语文">{{ zhangSanAverages.chinese }}</el-descriptions-item>
                  <el-descriptions-item label="数学">{{ zhangSanAverages.math }}</el-descriptions-item>
                  <el-descriptions-item label="英语">{{ zhangSanAverages.english }}</el-descriptions-item>
                  <el-descriptions-item label="物理">{{ zhangSanAverages.physics }}</el-descriptions-item>
                  <el-descriptions-item label="化学">{{ zhangSanAverages.chemistry }}</el-descriptions-item>
                  <el-descriptions-item label="生物">{{ zhangSanAverages.biology }}</el-descriptions-item>
                </el-descriptions>
              </div>
            </el-card>
          </el-col>
          <el-col :span="12">
            <el-card class="summary-card">
              <template #header>
                <div class="summary-header">班级各科平均成绩</div>
              </template>
              <div class="summary-content">
                <el-descriptions :column="3" border>
                  <el-descriptions-item label="语文">{{ classAverages.chinese }}</el-descriptions-item>
                  <el-descriptions-item label="数学">{{ classAverages.math }}</el-descriptions-item>
                  <el-descriptions-item label="英语">{{ classAverages.english }}</el-descriptions-item>
                  <el-descriptions-item label="物理">{{ classAverages.physics }}</el-descriptions-item>
                  <el-descriptions-item label="化学">{{ classAverages.chemistry }}</el-descriptions-item>
                  <el-descriptions-item label="生物">{{ classAverages.biology }}</el-descriptions-item>
                </el-descriptions>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.compare-analysis {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100%;
}

.analysis-card {
  max-width: 1200px;
  margin: 0 auto;
}

.card-header {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.chart-container {
  padding: 20px 0;
}

.chart {
  width: 100%;
  height: 500px;
}

.data-summary {
  margin-top: 30px;
}

.summary-card {
  margin-bottom: 20px;
}

.summary-header {
  font-weight: bold;
  text-align: center;
}

.summary-content {
  padding: 10px;
}
</style>