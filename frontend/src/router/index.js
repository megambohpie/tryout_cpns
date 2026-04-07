import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/auth/Login.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/auth/Register.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/admin/login',
      name: 'AdminLogin',
      component: () => import('@/views/auth/AdminLogin.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/views/Dashboard.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/tryout',
      name: 'TryoutList',
      component: () => import('@/views/tryout/TryoutList.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/tryout/:id',
      name: 'TryoutDetail',
      component: () => import('@/views/tryout/TryoutDetail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/tryout/:id/start',
      name: 'TryoutStart',
      component: () => import('@/views/tryout/TryoutStart.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/history',
      name: 'History',
      component: () => import('@/views/History.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('@/views/Profile.vue'),
      meta: { requiresAuth: true }
    },
    // Admin routes
    {
      path: '/admin',
      name: 'AdminDashboard',
      component: () => import('@/views/admin/Dashboard.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/admin/questions',
      name: 'AdminQuestions',
      component: () => import('@/views/admin/Questions.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin', 'content'] }
    },
    {
      path: '/admin/questions/create',
      name: 'AdminCreateQuestion',
      component: () => import('@/views/admin/CreateQuestion.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin', 'content'] }
    },
    {
      path: '/admin/questions/:id/edit',
      name: 'AdminEditQuestion',
      component: () => import('@/views/admin/EditQuestion.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin', 'content'] }
    },
    {
      path: '/admin/sessions',
      name: 'AdminSessions',
      component: () => import('@/views/admin/Sessions.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin', 'content'] }
    },
    {
      path: '/admin/sessions/create',
      name: 'AdminCreateSession',
      component: () => import('@/views/admin/CreateSession.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin', 'content'] }
    },
    {
      path: '/admin/payments',
      name: 'AdminPayments',
      component: () => import('@/views/admin/Payments.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin', 'payment'] }
    },
    {
      path: '/admin/users',
      name: 'AdminUsers',
      component: () => import('@/views/admin/Users.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin'] }
    },
    {
      path: '/admin/admins',
      name: 'AdminAdmins',
      component: () => import('@/views/admin/Admins.vue'),
      meta: { requiresAuth: true, requiresAdmin: true, requiresRole: ['superadmin'] }
    },
  ]
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
    return
  }
  
  // Check if route requires admin
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next('/dashboard')
    return
  }
  
  // Check if route requires specific role
  if (to.meta.requiresRole && !to.meta.requiresRole.includes(authStore.user?.adminRole)) {
    next('/admin')
    return
  }
  
  // Redirect authenticated users from auth pages
  if (authStore.isAuthenticated && (to.name === 'Login' || to.name === 'Register' || to.name === 'AdminLogin')) {
    if (authStore.isAdmin) {
      next('/admin')
    } else {
      next('/dashboard')
    }
    return
  }
  
  next()
})

export default router
