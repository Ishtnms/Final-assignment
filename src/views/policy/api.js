// src/api/news.js
import request from '@/utils/request.js'

// 获取新闻列表
export function getNewsList(page) {
  return request({
    url: `/news/list?page=${page}`,
    method: 'get',
  }).then(response => {
    return response.data
  })
}
