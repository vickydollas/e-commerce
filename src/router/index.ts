import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import StockShop from '../views/StockShop.vue'
import About from '../views/AboutPage.vue'

const router = createRouter({
  // This uses the browser's history API for clean URLs (e.g., /users instead of /#/users)
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
        path: '/shop',
        name: 'shop',
        component: StockShop
    },
    {
      path: '/about',
      name: 'about',
      component: About
    }
  ]
})
export default router