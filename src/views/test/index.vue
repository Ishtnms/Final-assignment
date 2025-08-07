<template>
  <div class="competition-registration">
    <el-page-header title="返回" content="竞赛报名" @back="goBack" class="page-header" />
    
    <h1 class="page-title">高中生学科竞赛报名系统</h1>
    
    <el-alert
      title="报名温馨提示"
      type="info"
      description="请认真填写报名信息，确保姓名、学校、年级等信息准确无误。报名成功后请关注手机短信通知。"
      show-icon
      style="margin-bottom: 20px"
    />
    
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="competition-list-card">
          <template #header>
            <div class="card-header">
              <span>可报名竞赛</span>
              <el-input
                v-model="searchKeyword"
                placeholder="搜索竞赛..."
                style="width: 240px"
                clearable
              >
                <template #prefix>
                  <el-icon><Search /></el-icon>
                </template>
              </el-input>
            </div>
          </template>
          
          <el-table 
            :data="filteredCompetitions" 
            style="width: 100%" 
            highlight-current-row
            @current-change="handleCompetitionSelect"
          >
            <el-table-column prop="name" label="竞赛名称" width="180" />
            <el-table-column prop="subject" label="学科" width="100">
              <template #default="scope">
                <el-tag :type="getSubjectTag(scope.row.subject)">
                  {{ scope.row.subject }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="level" label="竞赛级别" width="100" />
            <el-table-column prop="registrationDeadline" label="报名截止" width="120" />
            <el-table-column prop="competitionDate" label="竞赛时间" width="120" />
            <el-table-column label="操作" width="100">
              <template #default="scope">
                <el-button 
                  size="small" 
                  type="primary" 
                  @click="openRegistrationForm(scope.row)"
                  :disabled="isRegistrationClosed(scope.row)"
                >
                  {{ isRegistrationClosed(scope.row) ? '已截止' : '报名' }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          
          <div class="competition-info" v-if="selectedCompetition">
            <h3>{{ selectedCompetition.name }} 简介</h3>
            <p>{{ selectedCompetition.description }}</p>
            <el-row :gutter="10">
              <el-col :span="12">
                <p><strong>参赛对象：</strong>{{ selectedCompetition.target }}</p>
              </el-col>
              <el-col :span="12">
                <p><strong>报名费用：</strong>{{ selectedCompetition.fee }}</p>
              </el-col>
            </el-row>
          </div>
          
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="currentPage"
              :page-size="pageSize"
              :total="competitions.length"
              layout="prev, pager, next"
              background
              @current-change="handlePageChange"
            />
          </div>
        </el-card>
      </el-col>
      
      <el-col :span="8">
        <el-card class="registration-form-card">
          <template #header>
            <div class="card-header">
              <span>竞赛报名</span>
            </div>
          </template>
          
          <div v-if="selectedCompetition">
            <h3>{{ selectedCompetition.name }}</h3>
            
            <el-form
              ref="registrationFormRef"
              :model="registrationForm"
              :rules="registrationRules"
              label-width="90px"
              label-position="left"
            >
              <el-form-item label="姓名" prop="name">
                <el-input v-model="registrationForm.name" placeholder="请输入真实姓名" />
              </el-form-item>
              
              <el-form-item label="学校" prop="school">
                <el-input v-model="registrationForm.school" placeholder="请输入所在学校全称" />
              </el-form-item>
              
              <el-form-item label="年级" prop="grade">
                <el-select v-model="registrationForm.grade" placeholder="请选择年级" style="width: 100%">
                  <el-option label="高一" value="高一" />
                  <el-option label="高二" value="高二" />
                  <el-option label="高三" value="高三" />
                </el-select>
              </el-form-item>
              
              <el-form-item label="班级" prop="class">
                <el-input v-model="registrationForm.class" placeholder="请输入班级，如：1班" />
              </el-form-item>
              
              <el-form-item label="联系电话" prop="phone">
                <el-input v-model="registrationForm.phone" placeholder="请输入家长或本人手机号" />
              </el-form-item>
              
              <el-form-item label="辅导老师" prop="teacher">
                <el-input v-model="registrationForm.teacher" placeholder="请输入辅导老师姓名" />
              </el-form-item>
              
              <el-form-item label="身份证号" prop="idCard">
                <el-input v-model="registrationForm.idCard" placeholder="用于准考证制作和成绩认证" />
              </el-form-item>
              
              <el-form-item label="备注">
                <el-input
                  v-model="registrationForm.remarks"
                  type="textarea"
                  placeholder="如有特殊情况请说明（可选）"
                  :rows="2"
                />
              </el-form-item>
              
              <el-form-item>
                <el-button 
                  type="primary" 
                  @click="submitRegistration"
                  :loading="isSubmitting"
                  style="width: 100%"
                >
                  提交报名
                </el-button>
              </el-form-item>
            </el-form>
          </div>
          
          <div v-else class="no-selection">
            <el-empty description="请从左侧选择要报名的竞赛" />
          </div>
        </el-card>
        
        <el-card class="registration-info-card" style="margin-top: 20px">
          <template #header>
            <div class="card-header">
              <span>报名须知</span>
            </div>
          </template>
          
          <ul class="info-list">
            <li>报名只能本人进行，请勿代替他人报名</li>
            <li>报名信息提交后不可修改，请仔细核对</li>
            <li>报名截止后将不再接受报名申请</li>
            <li>竞赛具体时间地点将通过短信通知</li>
            <li>请保持手机畅通，及时关注相关信息</li>
            <li>如有疑问请联系：010-12345678</li>
          </ul>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {getCompetitionList,submitCompetitionRegistration} from '@/views/test/api.js'

const router = useRouter()

// 分页相关
const currentPage = ref(1)
const pageSize = ref(5)

// 搜索关键词
const searchKeyword = ref('')

// 是否正在提交
const isSubmitting = ref(false)

// 表单引用
const registrationFormRef = ref()

// 竞赛数据（面向高中生的竞赛）
const competitions = ref([
  {
    id: 0,
    name: '',
    subject: '',
    level: '',
    registrationDeadline: '',
    competitionDate: '',
    target: '',
    fee: '',
    description: ''
  }
])
//获取竞赛数据
const getTL = async (page)=>{
  competitions.value = (await getCompetitionList(page)).data
}
onMounted(()=>{
  getTL(1)
})
// 处理分页变化
const handlePageChange = (page) => {
  currentPage.value = page
  getTL(page)
}

// 过滤后的竞赛数据
const filteredCompetitions = computed(() => {
  if (!searchKeyword.value) {
    return competitions.value
  }
  return competitions.value.filter(competition => 
    competition.name.toLowerCase().includes(searchKeyword.value.toLowerCase()) ||
    competition.subject.toLowerCase().includes(searchKeyword.value.toLowerCase())
  )
})

// 选中的竞赛
const selectedCompetition = ref(null)

// 报名表单数据
const registrationForm = reactive({
  name: '',
  school: '',
  grade: '',
  class: '',
  phone: '',
  teacher: '',
  idCard: '',
  remarks: ''
})

// 表单验证规则
const registrationRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  school: [
    { required: true, message: '请输入学校', trigger: 'blur' }
  ],
  grade: [
    { required: true, message: '请选择年级', trigger: 'change' }
  ],
  class: [
    { required: true, message: '请输入班级', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  idCard: [
    { required: true, message: '请输入身份证号', trigger: 'blur' },
    { pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/, message: '请输入正确的身份证号码', trigger: 'blur' }
  ]
}

// 获取学科标签
const getSubjectTag = (subject) => {
  const subjectMap = {
    '数学': 'primary',
    '物理': 'success',
    '化学': 'warning',
    '生物': 'danger',
    '信息技术': '',
    '英语': 'info'
  }
  return subjectMap[subject] || 'info'
}

// 判断报名是否已截止
const isRegistrationClosed = (competition) => {
  const deadline = new Date(competition.registrationDeadline)
  const now = new Date()
  return now > deadline
}

// 处理竞赛选择
const handleCompetitionSelect = (competition) => {
  selectedCompetition.value = competition
}

// 打开报名表单
const openRegistrationForm = (competition) => {
  selectedCompetition.value = competition
  // 重置表单
  Object.keys(registrationForm).forEach(key => {
    registrationForm[key] = ''
  })
}

// 提交报名
const submitRegistration = () => {
  if (!selectedCompetition.value) {
    ElMessage.warning('请先选择要报名的竞赛')
    return
  }
  
  registrationFormRef.value.validate( async (valid) => {
    if (valid) {
      isSubmitting.value = true
      //获取storage中的id
      const userId = localStorage.getItem('userID')
      const result = (await submitCompetitionRegistration(userId, registrationForm)).code
        if(result === 1){
        isSubmitting.value = false
        ElMessageBox.alert(
          `报名成功！<br/>
          竞赛名称：${selectedCompetition.value.name}<br/>
          学生姓名：${registrationForm.name}<br/>
          所在学校：${registrationForm.school}<br/><br/>
          报名信息已提交，请保持手机畅通并关注短信通知。`,
          '报名成功',
          {
            type: 'success',
            dangerouslyUseHTMLString: true
          })}else{
        isSubmitting.value = false
        ElMessage.error('报名失败，请稍后重试或联系管理员')
          }
    
    } else {
      ElMessage.error('请完善报名信息')
    }
  })
}

// 返回上一页
const goBack = () => {
  router.back()
}
</script>

<style scoped>
.competition-registration {
  padding: 20px;
  max-width: 1400px;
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

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.competition-list-card,
.registration-form-card,
.registration-info-card {
  margin-bottom: 20px;
}

.competition-info {
  margin-top: 20px;
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.competition-info h3 {
  margin-top: 0;
  color: #409eff;
}

.competition-info p {
  color: #666;
  line-height: 1.6;
  margin: 10px 0;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.info-list {
  padding-left: 20px;
}

.info-list li {
  margin-bottom: 10px;
  line-height: 1.6;
}

.no-selection {
  text-align: center;
  padding: 30px 0;
}
</style>