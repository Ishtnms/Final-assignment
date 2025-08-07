import request from '@/utils/request.js'


// 获取活动列表
export function getActivityList(page) {
  return request({
    url: `/api/activities?page=${page}`,
    method: 'get',
  }).then(response => response.data)
}


// 报名活动
export function registerForActivity(activityId, id) {
  return request({
    url: `/api/activities/${activityId}?id=${id}`,
    method: 'post',
  }).then(response => response.data)
}

