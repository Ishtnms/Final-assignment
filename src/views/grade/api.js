import request from '@/utils/request.js'

// 获取成绩
export function getGrade(id) {
  return request({
    url: `/api/grade?id=${id}`,
    method: 'get',
  }).then((response) => {
    return response.data
  })
}


// 获取最近成绩
export function getRecentGrades(id) {
  return request({
    url: `/api/grades/recent?id=${id}`,
    method: 'get',
  }).then((response) => {
    return response.data
  })
}

// 获取校内竞赛成绩
export function getInSchoolCompetitionGrades(id) {
  return request({
    url: `/api/grades/competition/inschool?id=${id}`,
    method: 'get',
  }).then((response) => {
  return response.data
})
}

// 获取校外竞赛成绩
export function getOutSchoolCompetitionGrades(id) {
  return request({
    url: `/api/grades/competition/outschool?id=${id}`,
    method: 'get',
  }).then((response) => {
    return response.data
  })
}
