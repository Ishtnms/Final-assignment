<template>
  <div class="news-container">
    <el-page-header title="返回" content="教育新闻" @back="goBack" class="page-header" />
    
    <h1 class="page-title">教育新闻</h1>
    
    <el-tabs v-model="activeTab" class="news-tabs" @tab-change="handleTabChange">
      <el-tab-pane label="最新资讯" name="latest"></el-tab-pane>
      <el-tab-pane label="政策解读" name="policy"></el-tab-pane>
      <el-tab-pane label="校园动态" name="campus"></el-tab-pane>
      <el-tab-pane label="教育科技" name="technology"></el-tab-pane>
    </el-tabs>
    
    <div class="news-content">
      <el-row :gutter="20">
        <el-col 
          :xs="24" 
          :sm="12" 
          :md="8" 
          :lg="8" 
          v-for="news in newsList" 
          :key="news.id"
          class="news-col"
        >
          <el-card 
            class="news-card" 
            shadow="hover" 
            @click="openNews(news.url)"
          >
            <div class="news-image-container">
              <el-image
                :src="news.image"
                :alt="news.title"
                class="news-image"
                fit="cover"
                loading="lazy"
                @error="handleImageError"
              >
                <template #error>
                  <div class="image-slot">
                    <el-icon><Picture /></el-icon>
                  </div>
                </template>
              </el-image>
            </div>
            <div class="news-content">
              <h2 class="news-title">{{ news.title }}</h2>
              <p class="news-description">{{ news.description }}</p>
              <div class="news-meta">
                <el-tag size="small" type="primary">{{ ['政策解读','校园动态','教育科技'][news.source - 1] }}</el-tag>
                <span class="news-date">{{ news.date }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
      
      <div class="loading" v-if="loading">
        <el-skeleton :rows="4" animated />
      </div>
      
      <el-empty v-if="!loading && newsList.length === 0" description="暂无新闻数据" />
      
      <div class="pagination-container">
        <el-pagination
          v-if="newsList.length > 0"
          layout="prev, pager, next"
          :total="Total"
          :page-size="6"
          :current-page="CPage"
          @current-change="handlePageChange"
          background
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Picture } from '@element-plus/icons-vue'
import { getNewsList } from '@/views/policy/api.js'


const router = useRouter()
const newsList = ref([])
const loading = ref(false)
const activeTab = ref('latest')
// 分页相关，没做总数统计。
const Total = ref(10)
const CPage = ref(1)

const Result = ref()


const DataModle = ref({
  latest: [],
  policy: [],
  campus: [],
  technology: []
})

// 教育相关新闻数据
const fetchNews = async (currentPage) => {


  loading.value = true
  DataModle.value = (await getNewsList(currentPage)).data;
  
  

    // 根据当前标签获取对应的数据
    if (activeTab.value === 'latest') {
      newsList.value = DataModle.value.latest;
    } else if (activeTab.value === 'policy') {
      newsList.value = DataModle.value.policy;
    } else if (activeTab.value === 'campus') {
      newsList.value = DataModle.value.campus;
    } else if (activeTab.value === 'technology') {
      newsList.value = DataModle.value.technology;
    }

    // 如果没有数据，则显示最新资讯
    if (!newsList.value || newsList.value.length === 0) {
      newsList.value = DataModle.value.latest;
    }

  console.log(DataModle.value)
    const newsData = DataModle.value
    
    newsList.value = newsData[activeTab.value] || newsData.latest
    CPage.value = currentPage // 添加这一行来更新当前页码
    loading.value = false
 
}

// 处理图片加载错误
const handleImageError = (e) => {
  // Element Plus 的 el-image 组件会自动处理错误状态
  console.log('图片加载失败:', e)
}

// 打开新闻链接
const openNews = (url) => {
  window.open(url, '_blank')
}

// 返回上一页
const goBack = () => {
  router.back()
}

// 标签页切换
const handleTabChange = (tabName) => {
  CPage.value = 1 // 重置当前页为第一页
  fetchNews(1) // 重置为第一页
}

// 分页切换
const handlePageChange = (currentPage) => {
  console.log('当前页:', currentPage)
  fetchNews(currentPage)
}

onMounted(() => {
  fetchNews(1)
})
</script>

<style scoped>
.news-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 20px;
}

.page-title {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
  font-size: 28px;
  font-weight: bold;
}

.news-tabs {
  margin-bottom: 20px;
}

.news-content {
  min-height: 500px;
}

.news-col {
  margin-bottom: 20px;
}

.news-card {
  cursor: pointer;
  transition: all 0.3s ease;
  height: 100%;
}

.news-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.news-image-container {
  width: 100%;
  height: 180px;
  overflow: hidden;
  border-radius: 4px;
}

.news-image {
  width: 100%;
  height: 100%;
}

.image-slot {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background: #f5f7fa;
  color: #909399;
  font-size: 30px;
}

.news-content {
  padding: 15px;
}

.news-title {
  font-size: 16px;
  font-weight: bold;
  margin: 0 0 10px 0;
  color: #333;
  line-height: 1.4;
  height: 44px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.news-description {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  margin: 0 0 15px 0;
  height: 60px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.news-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #999;
}

.loading {
  padding: 20px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@media (max-width: 768px) {
  .news-container {
    padding: 10px;
  }
  
  .page-title {
    font-size: 24px;
  }
}
</style>