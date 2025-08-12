// src/utils/request.js
import axios from 'axios'

// https://m1.apifoxmock.com/m1/6410407-6107631-default
//前端测试使用网址
// 创建 axios 实例
const service = axios.create({
  baseURL:'http://192.168.86.128:8080', // 设置基础URL
  timeout: 5000 // 请求超时时间
})
export  function request(config) {
  return service(config)
.then(response => {


  return response})
.catch(error => {});
} 

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么
    // 可以在这里添加认证token等
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = token
    }
    return config
  },
  error => {
    // 对请求错误做些什么
    console.log(error)
    return Promise.reject(error)
  }
)


// 响应拦截器
service.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    const res = response
    
    // 可以根据后端返回的状态码进行处理
    // if (res.code !== 200) {
    //   // 处理错误状态
    //   console.error('请求错误:', res.message)
    //   return Promise.reject(new Error(res.message || 'Error'))
    // } else {
      return res
    // }
  },
  error => {
    // 对响应错误做点什么
    console.log('err' + error)
    return Promise.reject(error)
  }
)

export default service