<script setup>

import { onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';
import { getEduDistribution, getTitleDistribution } from '@/views/school/api.js';
const getChartOption = (data) => ({
  tooltip: {
    trigger: 'item'
  },
  legend: {
    top: '5%',
    left: 'center'
  },
  series: [
    {
      name: 'Access From',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 40,
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: data
    }
  ]
})
const initChart = (id, data) => {
  const chartDom = document.getElementById(id);
  const chart = echarts.init(chartDom);

  chart.setOption(getChartOption(data));
  chart.resize({ width: 600, height: 600 });
};


onMounted(() => {

  initChart('edu', eduData.value);
  initChart('ZC', zcData.value);
});

// 初始化两个图表的数据
var eduData = ref([])

var zcData = ref([])


// 查询条件
const selectedOption = ref(1); // 默认选中值

// 获取分布数据
const getData =  async (newValue) => {

  const eduData = (await getEduDistribution(newValue)).data
  const zcData = (await getTitleDistribution(newValue)).data

  console.log(zcData)
  const eduChart = echarts.getInstanceByDom(document.getElementById('edu'));
  eduChart.setOption(getChartOption(eduData));


  const ZCChart = echarts.getInstanceByDom(document.getElementById('ZC'));
  ZCChart.setOption(getChartOption(zcData));

};


//查询监听下拉框数据
watch(selectedOption,  (newValue) => {
  getData(newValue);
});
onMounted(() => {
   getData(1); // 默认加载第一中学的数据
});
</script>

<template>
  <!-- 查看条件 -->
  <div class="header-container">
    <h1>各校教师学历以及职称分布情况</h1>
    <el-select v-model="selectedOption" class="small-select" placeholder="请选择查看的学校">
      <el-option label="第一中学" :value="1" />
      <el-option label="第二中学" :value="2" />
      <el-option label="第三中学" :value="3" />
      <el-option label="第四中学" :value="4" />
      <el-option label="第五中学" :value="5" />
      <el-option label="第六中学" :value="6" />
    </el-select>
  </div>

  <!-- 图表 -->
  <div class="chart-container">
    <div id="edu" class="chart"></div>
    <div id="ZC" class="chart"></div>
  </div>
</template>

<style scoped>
.chart-container {
  display: flex;
  justify-content: space-between;
  width: 80%;
  margin: 0 auto;
}

.chart {
  width: 60%;
  /* 留出一些间距 */
  height: 500px;
}

/* 查询条件选择框 */
.header-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 10px;
}

.small-select {
  width: 200px;
  /* 宽度自适应内容 */
  margin-top: 8px;
  /* 让下拉框与标题有一定间距 */
}
</style>
