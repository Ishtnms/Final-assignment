import request from '@/utils/request.js'

// 获取竞赛列表
export function getCompetitionList(page) {
  return request({
    url: `/api/competitions?page=${page}`,
    method: 'get',
  }).then((response)=>{
    return response.data
  })
}

// 提交竞赛报名
export function submitCompetitionRegistration(id, registrationData) {
  return request({
    url: `/api/competitions/${id}`,
    method: 'post',
    data: registrationData
  })
}