<template>
  <div class="activity-navigation">
    <div class="header-section">
      <h1>活动报名中心</h1>
      <p>选择您感兴趣的活动并报名参与</p>
      <el-button type="primary" @click="goHome" round class="home-btn">
        <el-icon>
          <HomeFilled />
        </el-icon> 回到首页
      </el-button>
    </div>

    <div class="navigation-content">
      <div class="category-filter">
        <el-radio-group v-model="selectedCategory" size="large">
          <el-radio-button value="all">全部活动</el-radio-button>
          <el-radio-button value="student">学生活动</el-radio-button>
          <el-radio-button value="teacher">教师活动</el-radio-button>
          <el-radio-button value="family">家庭活动</el-radio-button>
        </el-radio-group>
      </div>

      <div class="activity-grid">
        <div v-for="activity in filteredActivities" :key="activity.id" class="activity-item"
          @click="viewActivity(activity)">
          <div class="activity-icon" :class="getActivityTypeClass(activity.category)">
            <el-icon :size="32" :class="getActivityTypeIconClass(activity.category)">
              <component :is="getActivityTypeIcon(activity.category)" />
            </el-icon>
          </div>
          <div class="activity-info">
            <h3>{{ activity.name }}</h3>
            <p class="activity-desc">{{ activity.description }}</p>
            <div class="activity-meta">
              <div class="meta-item">
                <el-icon>
                  <Calendar />
                </el-icon>
                <span>{{ activity.date }}</span>
              </div>
              <div class="meta-item">
                <el-icon>
                  <User />
                </el-icon>
                <span>{{ activity.participants }}人已报名</span>
              </div>
            </div>
            <div class="activity-status">
              <el-tag :type="getStatusType(activity.status)">{{ activity.status }}</el-tag>
            </div>
          </div>
        </div>
      </div>

      <div class="pagination-section">
        <el-pagination layout="prev, pager, next, jumper" :total="total" :page-size="pageSize"
          :current-page="currentPage" @current-change="handlePageChange" background hide-on-single-page />
      </div>
    </div>

    <el-drawer v-model="showDrawer" title="活动详情" direction="rtl" size="40%">
      <div v-if="currentActivity" class="activity-drawer">
        <div class="drawer-header">
          <div class="drawer-icon" :class="getActivityTypeClass(currentActivity.category)">
            <el-icon :size="40" :class="getActivityTypeIconClass(currentActivity.category)">
              <component :is="getActivityTypeIcon(currentActivity.category)" />
            </el-icon>
          </div>
          <div class="drawer-title">
            <h2>{{ currentActivity.name }}</h2>
            <el-tag :type="getStatusType(currentActivity.status)">{{ currentActivity.status }}</el-tag>
          </div>
        </div>

        <div class="drawer-content">
          <p class="drawer-desc">{{ currentActivity.description }}</p>

          <div class="drawer-details">
            <div class="detail-item">
              <el-icon>
                <Calendar />
              </el-icon>
              <div>
                <h4>活动时间</h4>
                <p>{{ currentActivity.date }}</p>
              </div>
            </div>

            <div class="detail-item">
              <el-icon>
                <Location />
              </el-icon>
              <div>
                <h4>活动地点</h4>
                <p>{{ currentActivity.location }}</p>
              </div>
            </div>

            <div class="detail-item">
              <el-icon>
                <User />
              </el-icon>
              <div>
                <h4>已报名人数</h4>
                <p>{{ currentActivity.participants }}人</p>
              </div>
            </div>
          </div>

          <div class="drawer-info">
            <h4>活动详情</h4>
            <p>{{ currentActivity.content }}</p>
          </div>
        </div>

        <div class="drawer-footer">
          <el-button type="primary" size="large" :disabled="currentActivity.status !== '报名中'"
            @click="confirmRegistration(currentActivity)" style="width: 100%;">
            {{ currentActivity.status === '报名中' ? '立即报名' : '报名已截止' }}
          </el-button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { getActivityList,registerForActivity } from '@/views/activity/api.js'
import {
  HomeFilled,
  Calendar,
  User,
  Location,
  Reading,
  Basketball,
  Microphone,
  OfficeBuilding,
  Trophy,
  Camera,
  UserFilled,
  Avatar,
  Help
} from '@element-plus/icons-vue'

const router = useRouter()

// 分页相关
const currentPage = ref(1)
const pageSize = ref(9)
const total = ref(100)

const selectedCategory = ref('all')
const showDrawer = ref(false)
const currentActivity = ref(null)
//初始化
onMounted(() => {
  getAcitvity(1)
})

// 活动数据（移除了 icon, color 和 route 属性）
const activities = ref([])

//获取活动列表
const getAcitvity = async (page) => {

  activities.value = (await getActivityList(page)).data

}

// 处理分页变化
const handlePageChange = (page) => {
  getAcitvity(page)
  console.log('当前页码:', page)
  currentPage.value = page

}

// 根据分类筛选活动
const filteredActivities = computed(() => {
  if (selectedCategory.value === 'all') {
    return activities.value
  }
  return activities.value.filter(activity => activity.category === selectedCategory.value)
})

// 获取活动类型对应的CSS类
const getActivityTypeClass = (category) => {
  const classMap = {
    'student': 'student-activity',
    'teacher': 'teacher-activity',
    'family': 'family-activity',
    'all': 'all-activity'
  }
  return classMap[category] || 'all-activity'
}

// 获取活动图标对应的CSS类
const getActivityTypeIconClass = (category) => {
  const classMap = {
    'student': 'student-icon',
    'teacher': 'teacher-icon',
    'family': 'family-icon',
    'all': 'all-icon'
  }
  return classMap[category] || 'all-icon'
}

// 获取活动类型对应的图标
const getActivityTypeIcon = (category) => {
  const iconMap = {
    'student': 'UserFilled',
    'teacher': 'Avatar',
    'family': 'HomeFilled',
    'all': 'Help'
  }
  return iconMap[category] || 'Help'
}

// 获取状态标签类型
const getStatusType = (status) => {
  switch (status) {
    case '报名中': return 'success'
    case '即将开始': return 'warning'
    case '已截止': return 'info'
    default: return 'info'
  }
}

// 查看活动详情
const viewActivity = (activity) => {
  currentActivity.value = activity
  showDrawer.value = true
}

// 确认报名
const confirmRegistration = (activity) => {
  ElMessageBox.confirm(
    `确定要报名参加"${activity.name}"吗？`,
    '活动报名确认',
    {
      confirmButtonText: '确认报名',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
      // 用户确认报名
      registerActivity(activity)
    })
    .catch(() => {
      // 用户取消报名
      ElMessage.info('已取消报名')
    })
}
// 执行报名操作
const registerActivity = async (activity) => {
  //获取storage内存贮的userID
  var id = localStorage.getItem('userID')
  const result =  (await registerForActivity(activity.id, id)).code
  if( result === 1){
  // 模拟报名过程
  ElMessage.success(`成功报名"${activity.name}"！请留意后续通知。`)

  // 更新参与人数（模拟）
  activity.participants += 1}
    else{
      ElMessage.error(`报名"${activity.name}"失败！请稍后再试。`)
    }
  // 关闭抽屉
  showDrawer.value = false
}

// 回到首页
const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.activity-navigation {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf9 100%);
  padding: 20px;
}

.header-section {
  text-align: center;
  padding: 40px 20px;
  position: relative;
}

.header-section h1 {
  font-size: 36px;
  color: #333;
  margin-bottom: 15px;
}

.header-section p {
  font-size: 18px;
  color: #666;
  margin-bottom: 30px;
}

.home-btn {
  position: absolute;
  top: 20px;
  right: 20px;
}

.navigation-content {
  max-width: 1200px;
  margin: 0 auto;
}

.category-filter {
  text-align: center;
  margin-bottom: 40px;
}

.activity-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
}

.activity-item {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}

.activity-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
}

.activity-icon {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s;
}

.student-activity {
  background-color: rgba(64, 158, 255, 0.15);
}

.teacher-activity {
  background-color: rgba(103, 194, 58, 0.15);
}

.family-activity {
  background-color: rgba(230, 162, 60, 0.15);
}

.all-activity {
  background-color: rgba(144, 147, 153, 0.15);
}

.student-icon {
  color: #409EFF;
}

.teacher-icon {
  color: #67C23A;
}

.family-icon {
  color: #E6A23C;
}

.all-icon {
  color: #909399;
}

.activity-info {
  padding: 20px;
}

.activity-info h3 {
  font-size: 18px;
  margin: 0 0 12px 0;
  color: #333;
}

.activity-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 15px 0;
  line-height: 1.5;
  min-height: 60px;
}

.activity-meta {
  margin-bottom: 15px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #999;
  margin-bottom: 8px;
}

.activity-status {
  text-align: right;
}

.pagination-section {
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
}

/* 抽屉样式 */
.activity-drawer {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.drawer-header {
  display: flex;
  gap: 20px;
  padding: 20px;
  border-bottom: 1px solid #eee;
  margin-bottom: 20px;
}

.drawer-icon {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.student-activity.drawer-icon {
  background-color: rgba(64, 158, 255, 0.15);
}

.teacher-activity.drawer-icon {
  background-color: rgba(103, 194, 58, 0.15);
}

.family-activity.drawer-icon {
  background-color: rgba(230, 162, 60, 0.15);
}

.all-activity.drawer-icon {
  background-color: rgba(144, 147, 153, 0.15);
}

.student-icon.drawer-icon {
  color: #409EFF;
}

.teacher-icon.drawer-icon {
  color: #67C23A;
}

.family-icon.drawer-icon {
  color: #E6A23C;
}

.all-icon.drawer-icon {
  color: #909399;
}

.drawer-title h2 {
  margin: 0 0 15px 0;
  color: #333;
}

.drawer-content {
  flex: 1;
  overflow-y: auto;
  padding: 0 20px;
}

.drawer-desc {
  font-size: 16px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 25px 0;
}

.drawer-details {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 25px;
}

.detail-item {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.detail-item h4 {
  margin: 0 0 5px 0;
  color: #333;
}

.detail-item p {
  margin: 0;
  color: #666;
}

.drawer-info h4 {
  margin: 0 0 15px 0;
  color: #333;
}

.drawer-info p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.drawer-footer {
  padding: 20px;
  border-top: 1px solid #eee;
}

@media (max-width: 768px) {
  .activity-navigation {
    padding: 10px;
  }

  .header-section h1 {
    font-size: 28px;
  }

  .header-section p {
    font-size: 16px;
  }

  .home-btn {
    position: static;
    margin-bottom: 20px;
  }

  .activity-grid {
    grid-template-columns: 1fr;
  }

  .drawer-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .category-filter :deep(.el-radio-group) {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .category-filter :deep(.el-radio-button) {
    display: block;
  }

  .category-filter :deep(.el-radio-button__inner) {
    width: 100%;
  }
}
</style>