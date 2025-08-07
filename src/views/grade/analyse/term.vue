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

const chartRef = ref(null)
let chartInstance = null

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return
  
  chartInstance = echarts.init(chartRef.value)
  
  // 提取各科成绩数据
  const chineseScores = examData.value.map(item => item.chinese)
  const mathScores = examData.value.map(item => item.math)
  const englishScores = examData.value.map(item => item.english)
  const physicsScores = examData.value.map(item => item.physics)
  const chemistryScores = examData.value.map(item => item.chemistry)
  const biologyScores = examData.value.map(item => item.biology)
  const examNames = examData.value.map(item => item.examName)
  
  // 图表配置
  const option = {
    title: {
      text: '张三同学各科成绩变化趋势',
      left: 'center',
      textStyle: {
        fontSize: 20,
        fontWeight: 'bold'
      }
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['语文', '数学', '英语', '物理', '化学', '生物'],
      top: '10%'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: examNames
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 150
    },
    series: [
      {
        name: '语文',
        type: 'line',
        data: chineseScores,
        smooth: true,
        itemStyle: { color: '#FF6600' },
        areaStyle: { opacity: 0.1 }
      },
      {
        name: '数学',
        type: 'line',
        data: mathScores,
        smooth: true,
        itemStyle: { color: '#0099FF' },
        areaStyle: { opacity: 0.1 }
      },
      {
        name: '英语',
        type: 'line',
        data: englishScores,
        smooth: true,
        itemStyle: { color: '#00CC66' },
        areaStyle: { opacity: 0.1 }
      },
      {
        name: '物理',
        type: 'line',
        data: physicsScores,
        smooth: true,
        itemStyle: { color: '#9900FF' },
        areaStyle: { opacity: 0.1 }
      },
      {
        name: '化学',
        type: 'line',
        data: chemistryScores,
        smooth: true,
        itemStyle: { color: '#FF3399' },
        areaStyle: { opacity: 0.1 }
      },
      {
        name: '生物',
        type: 'line',
        data: biologyScores,
        smooth: true,
        itemStyle: { color: '#FFCC00' },
        areaStyle: { opacity: 0.1 }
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
  <div class="score-analysis">
    <el-card class="analysis-card">
      <template #header>
        <div class="card-header">
          <span>学科成绩对比分析</span>
        </div>
      </template>
      
      <div class="chart-container">
        <div ref="chartRef" class="chart"></div>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.score-analysis {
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
</style>