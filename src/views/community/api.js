import request from '@/utils/request.js'

// 提交问题
export function submitProblem(data) {
  return request({
    url: '/api/problems/submit',
    method: 'post',
    data
  })
}

// 获取问题列表
export function getProblemList(params) {
  return request({
    url: '/api/problems/list',
    method: 'get',
    params
  }).then( (response) => {
    // 处理响应数据 
    return response.data
})
}
