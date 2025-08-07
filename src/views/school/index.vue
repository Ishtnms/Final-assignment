<script setup>

</script>

<template>
<div class="common-layout">
    <el-container>
      <!-- Header 区域 -->
      <el-header class="header">
        <span class="title">校园风采</span>
      </el-header>
      
      <el-container>
        <!-- 左侧菜单 -->
        <el-aside width="200px" class="aside">
          <el-scrollbar>
        <el-menu router >
        <el-menu-item index="/">
         <el-icon><HomeFilled /></el-icon>
          <span>回到首页</span>
        </el-menu-item>
        <el-menu-item index="/school/schoolHome">
          <el-icon><Link /></el-icon>
          <span>校园官网入口</span>
        </el-menu-item>
          <el-sub-menu index="/teacher">
            <template #title>
             <el-icon><Avatar /></el-icon>优秀教师
            </template>
              <el-menu-item index="/school/excellent"><el-icon><User /></el-icon>各校优秀教师</el-menu-item>
              <el-menu-item index="/school/report"><el-icon><Help /></el-icon>各校师资力量统计</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="/report">
            <template #title>
             <el-icon><Histogram /></el-icon>教学成果
            </template>
              <el-menu-item index="/school/competition"><el-icon><Trophy /></el-icon>竞赛得奖情况</el-menu-item>
              <el-menu-item index="/school/NCEE"><el-icon><Document /></el-icon>往年高考成绩统计</el-menu-item>
          </el-sub-menu>
         
        </el-menu>
      </el-scrollbar>
        </el-aside>
        
        <el-main>
           <router-view></router-view>
        </el-main>
      </el-container>
      
    </el-container>
  </div>
</template>

<style scoped>
.header {
  background-image: linear-gradient(to right, #00547d, #007fa4, #00aaa0, #00d072, #a8eb12);
}

.title {
  color: white;
  font-size: 40px;
  font-family: 楷体;
  line-height: 60px;
  font-weight: bolder;
}

.aside {
  width: 220px;
  border-right: 1px solid #ccc;
  height: 730px;
}
</style>