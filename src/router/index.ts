import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/home',
      name: 'name',
      component: () => import('../App.vue')
    },
    {
      path: '/',
      name: 'cardEditor',
      component: () => import('../views/CardMakerView.vue')
    },
  ],
})

export default router
