import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Auth/Login.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: Login,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/Auth/Registration.vue'),
    },
    {
      path: '/home',
      name: 'home',
      component:()=> import('../views/Dashboard/Home.vue')
    },
    {
      path: '/tasks',
      name: 'tasks',
      component:()=> import('../views/Dashboard/Tasks.vue')
    },
    {
      path: '/admin/home',
      name: 'admin-home',
      component:()=> import('../views/Dashboard/Admin/Home.vue')
    },
    {
      path: '/admin/users',
      name: 'admin-users',
      component:()=> import('../views/Dashboard/Admin/Users.vue')
    },
    {
      path: '/admin/tasks',
      name: 'admin-tasks',
      component:()=> import('../views/Dashboard/Admin/Tasks.vue')
    },
  ],
})

export default router
