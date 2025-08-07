import { createRouter, createWebHistory } from 'vue-router';
import index from '../views/layout/index.vue';
import test from '../views/test/index.vue';
import activity from '../views/activity/index.vue';
import community from '../views/community/index.vue';
import grade from '../views/grade/index.vue';
import policy from '../views/policy/index.vue';
import school from '../views/school/index.vue';
import schoolHome from '../views/school/schoolHome.vue';
import excellent from '../views/school/teacher/excellent.vue';
import report from '../views/school/teacher/report.vue';
import competition from '../views/school/students/competition.vue'
import NCEE from '../views/school/students/NCEE.vue'
import login from '../views/login/index.vue';
import now from '../views/grade/searchgrade/now.vue';
import recent from '../views/grade/searchgrade/recent.vue';
import inschool from '../views/grade/exam/inschool.vue';
import outschool from '../views/grade/exam/outschool.vue';
import compare from '../views/grade/analyse/compare.vue';
import term from '../views/grade/analyse/term.vue';

const routes = [
{
path: '/',
name: 'main',
component: index
},
{
 path: '/login',
name: 'login',
component: login
},
{
path: '/test',
name: 'test',
component: test,
beforeEnter: (to, from, next) => {
  // 检查用户是否已登录
  const token = localStorage.getItem('token');
  if (token) {
    // 已登录，允许访问
    next();
  } else {
    // 未登录，重定向到登录页面
    next('/login');
  }
}

},
{
path: '/activity',
name: 'activity',
component: activity,
beforeEnter: (to, from, next) => {
  // 检查用户是否已登录
  const token = localStorage.getItem('token');
  if (token) {
    // 已登录，允许访问
    next();
  } else {
    // 未登录，重定向到登录页面
    next('/login');
  }
}

},
{
path: '/community',
name: 'community',
component: community,
beforeEnter: (to, from, next) => {
  // 检查用户是否已登录
  const token = localStorage.getItem('token');
  if (token) {
    // 已登录，允许访问
    next();
  } else {
    // 未登录，重定向到登录页面
    next('/login');
  }
}

},
{
path: '/grade',
name: 'grade',
component: grade,
beforeEnter: (to, from, next) => {
  // 检查用户是否已登录
  const token = localStorage.getItem('token');
  if (token) {
    // 已登录，允许访问
    next();
  } else {
    // 未登录，重定向到登录页面
    next('/login');
  }
},
children:[
{path:'now' ,component: now },
{path:'recent' ,component:recent  },
{path:'inschool' ,component:inschool  },
{path: 'outschool',component: outschool },
{path: 'term',component:  term},
{path:'compare',component: compare },
]
},


{
path: '/policy',
name: 'policy',
component: policy
},
{
path: '/school',
name: 'school',
component: school,
children:[
{path:'schoolHome',component: schoolHome},
{path:'excellent',component: excellent},
{path:'report',component: report},
{path:'competition',component: competition},
{path:'NCEE',component:NCEE},]
}
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 全局前置守卫
router.beforeEach((to, from, next) => {
  // 如果访问的是登录页面，并且已经登录，则重定向到首页
  if (to.path === '/login') {
    const token = localStorage.getItem('token');
    if (token) {
      next('/');
      return;
    }
  }
  next();
});

export default router;
