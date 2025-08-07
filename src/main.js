import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import * as ElIconsVue from '@element-plus/icons-vue'
// 引入路由
import router from './router';




const study = createApp(App)
// 注册全局
study.use(router)
study.use(ElementPlus,{locale: zhCn,})
for (const [key, component] of Object.entries(ElIconsVue)) {
  study.component(key, component)
}
// study.use(ElementPlus)
study.mount('#app')
