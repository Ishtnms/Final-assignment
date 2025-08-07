<script setup>
import * as echarts from 'echarts';

import { onMounted , ref} from 'vue';
//图标初始化
const initChart = (id, data,String) => {
    const chartDom = document.getElementById(id);
    const chart = echarts.init(chartDom);
    var option;
    option = {
  title: {
    text: String
  },
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['第一中学', '第二中学', '第三中学', '第四中学', '第五中学','第六中学']
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  toolbox: {
    feature: {
      saveAsImage: {}
    }
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['2019', '2018','2020', '2021', '2022', '2024', '2025']
  },
  yAxis: {
    type:'value'
  },
  series: data
};
    chart.setOption(option);
}
// 一本数据
const firstData = [
  {
    name: '第一中学',
    type: 'line',
    data: [80, 85, 78, 90, 82, 93, 88]
  },
  {
    name: '第二中学',
    type: 'line',
    data: [75, 78, 80, 85, 88, 90, 92]
  },
  {
    name: '第三中学',
    type: 'line',
    data: [70, 72, 75, 78, 80, 85, 89]
  },
  {
    name: '第四中学',
    type: 'line',
    data: [65, 68, 70, 75, 77, 80, 84]
  },
  {
    name: '第五中学',
    type: 'line',
    data: [60, 62, 65, 68, 70, 75, 79]
  },
  {
    name: '第六中学',
    type: 'line',
    data: [55, 58, 60, 63, 66, 69, 72]
  }
];
// 二本数据
    const secondData = [
  {
    name: '第一中学',
    type: 'line',
    data: [90, 92, 91, 93, 94, 95, 96]
  },
  {
    name: '第二中学',
    type: 'line',
    data: [85, 88, 89, 90, 91, 92, 93]
  },
  {
    name: '第三中学',
    type: 'line',
    data: [80, 82, 84, 86, 88, 90, 91]
  },
  {
    name: '第四中学',
    type: 'line',
    data: [75, 77, 79, 80, 82, 84, 86]
  },
  {
    name: '第五中学',
    type: 'line',
    data: [70, 72, 74, 76, 78, 80, 82]
  },
  {
    name: '第六中学',
    type: 'line',
    data: [65, 67, 69, 71, 73, 75, 77]
  }
];

onMounted(() => { 
 initChart('firstChart', firstData,'各校一本上线率对比');
 initChart('secondChart', secondData,'各校二本上线率对比');
})

</script>

<template>
<h1>高考成绩展示</h1>
<div id="firstChart" style="width: 100%; height: 400px"></div>
<div id="secondChart" style="width: 100%; height: 400px"></div>
</template>

<style scoped>

</style>