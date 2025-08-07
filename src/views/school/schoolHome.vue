<script setup>
import { ref } from 'vue'

   const schools = ref( [
        { id: 1, name: '北京大学', url: 'https://www.pku.edu.cn', logo: '/images/logo.svg' },
        { id: 2, name: '清华大学', url: 'https://www.tsinghua.edu.cn', logo: '/images/logo.svg' },
        { id: 3, name: '复旦大学', url: 'https://www.fudan.edu.cn', logo: '/images/logo.svg' },
        { id: 4, name: '上海交通大学', url: 'https://www.sjtu.edu.cn', logo: '/images/logo.svg' },
        { id: 5, name: '浙江大学', url: 'https://www.zju.edu.cn', logo: '/images/logo.svg' },
        { id: 6, name: '南京大学', url: 'https://www.nju.edu.cn', logo: '/images/logo.svg' }
      ])
  

</script>
<template>
  
    <div class="school-gallery">
      <h1>合作院校</h1>
      <div class="school-grid">
        <a v-for="school in schools" :key="school.id" :href="school.url" target="_blank" class="school-item">
          <img :src="school.logo" :alt="school.name" class="school-logo" />
          <p>{{ school.name }}</p>
        </a>
      </div>
    </div>

</template>

<style scoped>
.school-gallery {
  padding: 20px;
}

.school-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3列布局 */
  gap: 20px; /* 每个卡片之间的间距 */
}

.school-item {
  text-align: center;
  text-decoration: none;
  color: #333;
}

.school-logo {
  width: 100px;
  height: 100px;
  object-fit: contain;
  margin-bottom: 10px;
}
</style>

