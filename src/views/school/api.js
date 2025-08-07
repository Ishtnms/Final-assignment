// src/views/school/api.js
import {request} from '@/utils/request.js'

// 获取学校信息


// 获取优秀教师列表
export function getExcellentTeachers(params) {
  return request({
    url: '/school/teachers/excellent',
    method: 'get',
    params
  }).then(response => {
    // 处理分页数据，直接返回列表部分

    return response.data;
  })
}

// 获取教师报告列表
export function getTeacherReports(id) {
  return request({
    url: `/school/teachers/reports?id=${id}`,
    method: 'get',
  }).then(response => {
    // 处理分页数据，直接返回列表部分
    return response.data;
  })
}

// 获取学生竞赛信息
export function getStudentCompetitions() {
  return request({
    url: '/school/students/competitions',
    method: 'get',
  }).then(response => {
    return response.data;
  })
}


// 获取教师学历分布数据
export function getEduDistribution(schoolId) {
  return request({
    url: '/school/teachers/edu-distribution',
    method: 'get',
    params: { schoolId }
  }).then(response => {
    return response.data;
  })
}

// 获取教师职称分布数据
export function getTitleDistribution(schoolId) {
  return request({
    url: '/school/teachers/title-distribution',
    method: 'get',
    params: { schoolId }
  }).then(response => {
    return response.data;
  })
}