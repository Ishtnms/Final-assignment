<template>
  <div class="mailbox-page">
    <div class="mailbox-header">
      <h1>问题反馈平台</h1>
      <p>欢迎提交您遇到的问题，我们将及时处理并反馈解决情况</p>
      <div class="header-actions">
        <el-button type="primary" @click="goToHome" round>
          <el-icon>
            <HomeFilled />
          </el-icon>
          回到首页
        </el-button>
      </div>
    </div>

    <div class="mailbox-content">
      <el-row :gutter="20">
        <el-col :span="24" class="mailbox-form-col">
          <el-card class="mailbox-form-card">
            <template #header>
              <div class="card-header">
                <span>提交问题</span>
              </div>
            </template>

            <el-form :model="mailForm" :rules="mailRules" ref="mailFormRef" label-width="100px" class="mail-form">
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="姓名" prop="name">
                    <el-input v-model="mailForm.name" placeholder="请输入您的姓名" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="联系方式" prop="contact">
                    <el-input v-model="mailForm.contact" placeholder="请输入电话或邮箱" />
                  </el-form-item>
                </el-col>
              </el-row>

              <el-form-item label="问题类型" prop="type">
                <el-select v-model="mailForm.type" placeholder="请选择问题类型" style="width: 100%;">
                  <el-option label="教学问题" value="teaching" />
                  <el-option label="设施问题" value="facility" />
                  <el-option label="管理问题" value="management" />
                  <el-option label="其他问题" value="other" />
                </el-select>
              </el-form-item>

              <el-form-item label="问题标题" prop="subject">
                <el-input v-model="mailForm.subject" placeholder="请输入问题标题" />
              </el-form-item>

              <el-form-item label="问题描述" prop="content">
                <el-input v-model="mailForm.content" type="textarea" :rows="6" placeholder="请详细描述您遇到的问题"
                  maxlength="1000" show-word-limit />
              </el-form-item>

              

              <el-form-item>
                <el-button type="primary" @click="submitMail">提交问题</el-button>
                <el-button @click="resetForm">重置</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </el-col>

        <el-col :span="24" class="mailbox-list-col">
          <el-card class="mailbox-list-card">
            <template #header>
              <div class="card-header">
                <span>问题列表</span>
              </div>
            </template>

            <el-tabs v-model="activeTab" @tab-change="handleTabChange">
              <el-tab-pane label="已解决" name="replied"></el-tab-pane>
              <el-tab-pane label="处理中" name="pending"></el-tab-pane>
            </el-tabs>

            <el-table :data="mailList" style="width: 100%" v-loading="loading" @row-click="viewMailDetail"
              :row-class-name="tableRowClassName">
              <el-table-column prop="id" label="编号" width="100" />
              <el-table-column prop="subject" label="问题标题" show-overflow-tooltip>
                <template #default="scope">
                  <span class="mail-subject">{{ scope.row.subject }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="name" label="提交人" width="120" />
              <el-table-column prop="date" label="提交时间" width="180" />
              <el-table-column prop="status" label="处理状态" width="100">
                <template #default="scope">
                  <el-tag :type="scope.row.status === '已解决' ? 'success' : 'warning'">
                    {{ scope.row.status }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>

            <div class="pagination-container">
              <el-pagination v-model:current-page="currentPage" :page-size="5" :small="false" :disabled="false"
                :background="true" layout="total, prev, pager, next, jumper" :total="total"
                @current-change="handleCurrentChange" />
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 问题详情对话框 -->
    <el-dialog v-model="showMailDetail" title="问题详情" width="700px" class="mail-detail-dialog">
      <div class="mail-detail-content" v-if="currentMail.id">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="编号">{{ currentMail.id }}</el-descriptions-item>
          <el-descriptions-item label="提交人">{{ currentMail.name }}</el-descriptions-item>
          <el-descriptions-item label="联系方式">{{ currentMail.contact }}</el-descriptions-item>
          <el-descriptions-item label="提交时间">{{ currentMail.date }}</el-descriptions-item>
          <el-descriptions-item label="问题标题">{{ currentMail.subject }}</el-descriptions-item>
          <el-descriptions-item label="问题类型">{{ getProblemTypeText(currentMail.type) }}</el-descriptions-item>
          <el-descriptions-item label="处理状态">
            <el-tag :type="currentMail.status === '已解决' ? 'success' : 'warning'">
              {{ currentMail.status }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="问题描述">
            <div class="mail-content">{{ currentMail.content }}</div>
          </el-descriptions-item>
        </el-descriptions>

        <div class="reply-section" v-if="currentMail.reply">
          <h3 style="margin-top: 20px;">处理结果</h3>
          <div class="reply-content">
            <p>{{ currentMail.reply }}</p>
            <div class="reply-info">
              <span>处理时间：{{ currentMail.replyDate }}</span>
            </div>
          </div>
        </div>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showMailDetail = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Search, HomeFilled } from '@element-plus/icons-vue'
import {getProblemList,submitProblem} from '@/views/community/api.js'

const router = useRouter()

// 表单相关
const mailFormRef = ref()
const mailForm = reactive({
  name: '',
  contact: '',
  type: '',
  subject: '',
  content: ''
})

const mailRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  contact: [
    { required: true, message: '请输入联系方式', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择问题类型', trigger: 'change' }
  ],
  subject: [
    { required: true, message: '请输入问题标题', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入问题描述', trigger: 'blur' }
  ]
}



// 问题列表相关
const activeTab = ref('all')
const loading = ref(false)
const currentPage = ref(1)
const total = ref(100)
const searchKeyword = ref('')
const currentTableName = ref('replied')

const mailList = ref([
])

// 问题详情相关
const showMailDetail = ref(false)
const currentMail = ref({})

// 方法
const submitMail = () => {
  mailFormRef.value.validate(async (valid) => {
    if (valid) {

      const result = (await submitProblem(mailForm)).code
      if (result === 1) {
      ElMessage.success('问题提交成功！我们会尽快处理并反馈解决情况。')
      resetForm()
      } else {
        ElMessage.error('问题提交失败，请稍后再试！')
        return false
      }
    } else {
      ElMessage.error('请填写完整信息！')
      return false
    }
  })
}

const resetForm = () => {
  mailFormRef.value.resetFields()

}

const handleTabChange = (tabName) => {
  // 根据标签页筛选问题
  currentPage.value = 1
  currentTableName.value = tabName
  console.log(currentTableName.value)
  fetchMailList()
}


const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchMailList()
}

const fetchMailList = async () => {
  
  const params = { page: currentPage.value, tabName: currentTableName.value }
  mailList.value = (await getProblemList(params)).data


}

const viewMailDetail = (row) => {
  currentMail.value = row
  showMailDetail.value = true
}

const tableRowClassName = ({ row }) => {
  if (row.status === '处理中') {
    return 'pending-row'
  }
  return ''
}

// 获取问题类型文本
const getProblemTypeText = (type) => {
  const typeMap = {
    'teaching': '教学问题',
    'facility': '设施问题',
    'management': '管理问题',
    'other': '其他问题'
  }
  return typeMap[type] || '未知类型'
}

// 回到首页
const goToHome = () => {
  router.push('/')
}

onMounted(() => {
  fetchMailList()
})
</script>

<style scoped>
.mailbox-page {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.mailbox-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px 0;
  background: linear-gradient(to right, #409eff, #1890ff);
  border-radius: 8px;
  color: white;
  position: relative;
}

.mailbox-header h1 {
  font-size: 32px;
  margin-bottom: 10px;
}

.mailbox-header p {
  font-size: 16px;
  opacity: 0.9;
  margin-bottom: 20px;
}

.header-actions {
  position: absolute;
  top: 20px;
  right: 20px;
}

.mailbox-content {
  max-width: 1200px;
  margin: 0 auto;
}

.mailbox-form-col,
.mailbox-list-col {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mail-form {
  padding: 20px 0;
}

.mail-subject {
  color: #409eff;
  cursor: pointer;
}

.mail-subject:hover {
  text-decoration: underline;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

.mail-detail-content {
  padding: 10px;
}

.mail-content {
  white-space: pre-wrap;
  line-height: 1.6;
  min-height: 60px;
}

.reply-section {
  margin-top: 20px;
}

.reply-content {
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  margin-top: 10px;
}

.reply-info {
  margin-top: 10px;
  color: #999;
  font-size: 12px;
  text-align: right;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.pending-row {
  background-color: #fff7e6;
}

@media (max-width: 768px) {
  .mailbox-page {
    padding: 10px;
  }

  .mailbox-header h1 {
    font-size: 24px;
  }

  .header-actions {
    position: static;
    margin-top: 15px;
  }

  :deep(.el-form-item__label) {
    width: 100% !important;
    text-align: left !important;
    padding-bottom: 5px;
  }

  :deep(.el-form-item__content) {
    margin-left: 0 !important;
  }

  :deep(.el-row) {
    flex-direction: column;
  }

  :deep(.el-col) {
    width: 100%;
    margin-bottom: 15px;
  }
}
</style>