import { createRouter, createWebHistory } from 'vue-router'
import Showcase from '@/pages/Showcase.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/showcase',
      name: 'showcase',
      component: Showcase,
    },
  ],
})

export default router
