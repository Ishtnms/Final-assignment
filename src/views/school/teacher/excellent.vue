<script setup>
import { onMounted, ref } from 'vue'
import { getExcellentTeachers,getTeacherReports } from '@/views/school/api.js'
//记得加一个查询总数据量的功能
//查询条件
const ruleForm = ref({
  id:1,
  currentPage: 1,
  region: "",
  gender: '',
  name: ''
})

const ruleFormRef = ref(null)

const onQuery = async() => {
  ruleForm.value.currentPage = currentPage.value
  await getExcellentTeachers(ruleForm.value).then(data => {
    // 处理查询结果
    teachers.value = data.data.excellentTeachers
    pageTotal.value = data.data.total

  }).catch(error => {
    // 处理查询错误 提示
   console.log('查询失败！请稍后再试。')
  })
  // TODO: 添加查询逻辑
  console.log('查询条件:', ruleForm.value)
}

//老师展示
const teachers = ref([
  {
    teacherId: 1,
    name:'',
    subject: '',
    img: '',
    school: 1,
  }
])

const showTeacher = async(id) => {
  await getTeacherReports(id).then(response => {

    // 处理教师详细信息
    console.log('教师信息:', response.data)
    teacherInfo.value = response.data

    
  }).catch(error => {
    console.error('获取教师信息失败:', error)
  })
  dialogVisible.value = true
}

//老师展示对话框部分
const dialogVisible = ref(false)
const teacherInfo = ref({
  name: '',
  subject: '',
  img: '',
  school: 1,
  edu: 1,
  age: 18,
  gender: 2,
  zhicheng: 1,
  workExp: '',
  prize: ''
})

// 分页
const pageTotal = ref()
const currentPage = ref(1)
const pageSize = ref(9)
const handlePageChange = (newPage) => {
  currentPage.value = newPage
  onQuery()
  console.log('切换到第', newPage, '页')
}

onMounted(() => {
  onQuery();
  // 获取分页数据
  pageTotal.value = 30
})
</script>

<template>
  <!-- 查询表单 -->
  <div class="form-container">
    <el-card class="search-card">
      <template #header>
        <div class="card-header">
          <span>优秀教师查询</span>
        </div>
      </template>
      <el-form ref="ruleFormRef" :model="ruleForm" label-width="80px" class="search-form">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="教师姓名" prop="name">
              <el-input v-model="ruleForm.name" placeholder="请输入教师姓名" clearable />
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="性别" prop="gender">
              <el-select v-model="ruleForm.gender" placeholder="请选择性别" style="width: 100%">
                <el-option label="全部" value="" />
                <el-option label="男" value="1" />
                <el-option label="女" value="2" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6">
           <el-select v-model="ruleForm.region" placeholder="请选择学校" style="width: 100%">
                <el-option label="全部学校" value="" />
                <el-option label="第一中学" value="1" />
                <el-option label="第二中学" value="2" />
                <el-option label="第三中学" value="3" />
                <el-option label="第四中学" value="4" />
                <el-option label="第五中学" value="5" />
                <el-option label="第六中学" value="6" />
              </el-select>
          </el-col>

          <el-col :span="6">
            <el-form-item label-width="0">
              <el-button type="primary" @click="onQuery" style="width: 100%">
                <el-icon>
                  <Search />
                </el-icon>
                查询
              </el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>
  </div>

  <!-- 展示列表 -->
  <div class="teacher-gallery">
    <el-card class="gallery-card">
      <template #header>
        <div class="card-header">
          <span>优秀教师风采</span>
        </div>
      </template>
      <div class="teacher-grid">
        <el-card v-for="teacher in teachers" :key="teacher.teacherId" class="teacher-card" @click="showTeacher(teacher.teacherId)">
          <div class="teacher-content">
            <div class="teacher-avatar">
              <img :src="teacher.img" :alt="teacher.name" class="teacher-img" />
            </div>
            <div class="teacher-info">
              <h3 class="teacher-name">{{ teacher.name }}</h3>
              <p class="teacher-subject">{{ teacher.subject }}教师</p>
              <p class="teacher-school">{{['第一中学', '第二中学', '第三中学', '第四中学', '第五中学', '第六中学'][teacher.schoolId - 1] }}</p>
            </div>
          </div>
        </el-card>
      </div>
    </el-card>
  </div>

  <!--老师详细信息展示  -->
  <el-dialog v-model="dialogVisible" title="教师详细信息" width="700px" class="teacher-dialog">
    <el-card class="teacher-detail-card">
      <div class="teacher-detail">
        <!-- 图片部分 -->
        <div class="image-container">
          <img :src="teacherInfo.img" :alt="teacherInfo.name" class="teacher-detail-img" />
        </div>

        <!-- 右侧信息部分 -->
        <div class="info-container">
          <div class="detail-row">
            <el-tag type="primary" effect="dark">{{ ['第一中学', '第二中学', '第三中学', '第四中学', '第五中学', '第六中学'][teacherInfo.schoolId-1] }}</el-tag>
          </div>
          <div class="detail-row">
            <h2 class="teacher-full-name">{{ teacherInfo.name }}</h2>
          </div>
          <div class="detail-row">
            <span class="label">学科：</span>
            <span class="value">{{ teacherInfo.subject }}</span>
          </div>
          <div class="detail-row">
            <span class="label">性别：</span>
            <span class="value">{{ teacherInfo.gender === 1 ? '男' : '女' }}</span>
          </div>
          <div class="detail-row">
            <span class="label">年龄：</span>
            <span class="value">{{ teacherInfo.age }}岁</span>
          </div>
          <div class="detail-row">
            <span class="label">学历：</span>
            <span class="value">{{ ['初中','高中','本科', '硕士', '博士'][teacherInfo.edu - 1] }}</span>
          </div>
          <div class="detail-row">
            <span class="label">职称：</span>
            <span class="value">{{ ['三级教师','二级教师','一级教师','高级教师','正高级教师'][teacherInfo.zhicheng - 1] }}</span>
          </div>
        </div>
      </div>

      <!-- 工作经历和获奖情况 -->
      <div class="additional-info">
        <el-tabs type="border-card">
          <el-tab-pane label="工作经历">
            <div class="tab-content">
              <p class="description-text">{{ teacherInfo.workExp }}</p>
            </div>
          </el-tab-pane>
          <el-tab-pane label="获奖情况">
            <div class="tab-content">
              <p class="description-text">{{ teacherInfo.prize }}</p>
            </div>
          </el-tab-pane>
          <el-tab-pane label="教学理念">
            <div class="tab-content">
              <p class="description-text">以学生为中心，注重启发式教学，培养学生的创新思维和实践能力。坚信每个学生都有自己的闪光点，致力于帮助学生发现并发展自己的潜能。</p>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>
  </el-dialog>

  <!-- 分页条 -->
  <div class="pagination-container">
    <el-pagination background layout="prev, pager, next, jumper, ->, total" :current-page="currentPage"
      @current-change="handlePageChange" :total="pageTotal" :page-size="pageSize" />
  </div>
</template>

<style scoped>
.form-container {
  padding: 20px;
}

.search-card {
  max-width: 1200px;
  margin: 0 auto;
}

.card-header {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.search-form {
  padding: 10px 0;
}

.teacher-gallery {
  padding: 0 20px 20px;
}

.gallery-card {
  max-width: 1200px;
  margin: 0 auto;
}

.teacher-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 20px 0;
}

.teacher-card {
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid #ebeef5;
  height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.teacher-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-color: #409eff;
}

.teacher-content {
  text-align: center;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.teacher-avatar {
  display: flex;
  justify-content: center;
  margin-bottom: 15px;
}

.teacher-img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: contain;
  border: 2px solid #409eff;
}

.teacher-info h3 {
  margin: 0 0 5px 0;
  font-size: 18px;
  color: #333;
}

.teacher-subject {
  margin: 5px 0;
  color: #666;
  font-size: 14px;
}

.teacher-school {
  margin: 5px 0;
  color: #999;
  font-size: 13px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  padding: 30px 20px;
}

.teacher-dialog :deep(.el-dialog__header) {
  background-color: #f5f7fa;
  border-bottom: 1px solid #ebeef5;
  padding: 15px 20px;
}

.teacher-dialog :deep(.el-dialog__title) {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.teacher-detail-card {
  border: none;
}

.teacher-detail {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 4px;
  margin-bottom: 20px;
}

.image-container {
  margin-right: 20px;
}

.teacher-detail-img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: contain;
  border: 3px solid #409eff;
}

.info-container {
  flex: 1;
}

.teacher-full-name {
  margin: 0 0 15px 0;
  font-size: 24px;
  color: #333;
}

.detail-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.label {
  font-weight: bold;
  width: 60px;
  color: #666;
}

.value {
  flex-grow: 1;
  color: #333;
}

.additional-info {
  margin-top: 20px;
}

:deep(.el-tabs__content) {
  padding: 20px 0;
}

.tab-content {
  min-height: 100px;
}

.description-text {
  line-height: 1.8;
  color: #666;
  white-space: pre-line;
}
</style>