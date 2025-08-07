<script setup>

</script>

<template>
<div class="common-layout">
    <el-container>
      <!-- Header 区域 -->
      <el-header class="header">
        <span class="title">成绩查询</span>
      </el-header>
      
      <el-container>
        <!-- 左侧菜单 -->
        <el-aside width="200px" class="aside">
          <el-scrollbar>
        <el-menu router >
          
        <el-menu-item index="/">
          <el-icon><Position /></el-icon>
          <span>回到首页</span>
        </el-menu-item>
          
          <el-sub-menu index="/grade/test">
            <template #title>
             <el-icon><Menu /></el-icon>考试成绩查询
            </template>
              <el-menu-item index="/grade/now"><el-icon><HomeFilled /></el-icon>最新考试成绩</el-menu-item>
              <el-menu-item index="/grade/recent"><el-icon><Avatar /></el-icon>近期成绩查询</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="/grade/competition">
            <template #title>
             <el-icon><Setting /></el-icon>竞赛活动成绩
            </template>
              <el-menu-item index="/grade/inschool"><el-icon><HelpFilled /></el-icon>校内竞赛</el-menu-item>
              <el-menu-item index="/grade/outschool"><el-icon><Avatar /></el-icon>校外竞赛成绩</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="/grade/report">
            <template #title>
             <el-icon><Histogram /></el-icon>成绩分析
            </template>
              <el-menu-item index="/grade/term"><el-icon><DataAnalysis /></el-icon>本学期成绩变化</el-menu-item>
              <el-menu-item index="/grade/compare"><el-icon><Share /></el-icon>学科能力对比</el-menu-item>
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