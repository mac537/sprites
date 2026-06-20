import { createWebHistory, createRouter } from 'vue-router'
// import MainLayout from '@/layouts/MainLayout.vue'
// import HomePage from '@/pages/HomePage.vue'
// import LoginPage from '@/pages/LoginPage.vue'
import HomePage from '@/pages/HomePage.vue'
// import PaymentHistoryPage from '@/pages/PaymentHistoryPage.vue'
// import AnalyticsPage from '@/pages/AnalyticsPage.vue'
// import { initializeAuth, isAuthenticated } from '@/auth'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
      meta: {
        guestOnly: true,
      },
    }
  ]
});

// router.beforeEach(async (to) => {
//   await initializeAuth()

//   if (to.meta.requiresAuth && !isAuthenticated.value) {
//     const redirect = to.fullPath && to.fullPath !== '/' ? to.fullPath : undefined

//     return {
//       name: 'login',
//       query: redirect ? { redirect } : undefined,
//     }
//   }

//   if (to.meta.guestOnly && isAuthenticated.value) {
//     return typeof to.query.redirect === 'string' ? to.query.redirect : '/'
//   }

//   return true
// })

export default router;