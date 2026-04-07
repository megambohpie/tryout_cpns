<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Admin Header -->
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-purple-600">Admin Panel</h1>
          </div>
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-600">
              {{ authStore.currentUser?.full_name }} ({{ authStore.currentUser?.adminRole }})
            </span>
            <el-button @click="handleLogout" type="danger" size="small">
              Keluar
            </el-button>
          </div>
        </div>
      </div>
    </header>

    <div class="flex">
      <!-- Sidebar -->
      <aside class="w-64 bg-white shadow-md min-h-screen">
        <nav class="mt-5 px-2">
          <div class="space-y-1">
            <router-link
              to="/admin"
              class="group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-50 hover:text-gray-900"
              :class="{ 'bg-purple-50 text-purple-600': $route.name === 'AdminDashboard' }"
            >
              <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              Dashboard
            </router-link>

            <!-- Content Admin Menu -->
            <template v-if="authStore.isContentAdmin || authStore.isSuperAdmin">
              <div class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 py-1">
                Konten
              </div>
              <router-link
                to="/admin/questions"
                class="group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-50 hover:text-gray-900"
                :class="{ 'bg-purple-50 text-purple-600': $route.name === 'AdminQuestions' }"
              >
                <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Soal
              </router-link>
              <router-link
                to="/admin/sessions"
                class="group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-50 hover:text-gray-900"
                :class="{ 'bg-purple-50 text-purple-600': $route.name === 'AdminSessions' }"
              >
                <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Sesi Tryout
              </router-link>
            </template>

            <!-- Payment Admin Menu -->
            <template v-if="authStore.isPaymentAdmin || authStore.isSuperAdmin">
              <div class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 py-1">
                Pembayaran
              </div>
              <router-link
                to="/admin/payments"
                class="group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-50 hover:text-gray-900"
                :class="{ 'bg-purple-50 text-purple-600': $route.name === 'AdminPayments' }"
              >
                <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                Pembayaran
              </router-link>
            </template>

            <!-- Super Admin Menu -->
            <template v-if="authStore.isSuperAdmin">
              <div class="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 py-1">
                Manajemen
              </div>
              <router-link
                to="/admin/users"
                class="group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-50 hover:text-gray-900"
                :class="{ 'bg-purple-50 text-purple-600': $route.name === 'AdminUsers' }"
              >
                <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
                User
              </router-link>
              <router-link
                to="/admin/admins"
                class="group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-50 hover:text-gray-900"
                :class="{ 'bg-purple-50 text-purple-600': $route.name === 'AdminAdmins' }"
              >
                <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
                Admin
              </router-link>
            </template>
          </div>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 p-6">
        <DashboardContent />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ElMessage } from 'element-plus'
import DashboardContent from './DashboardContent.vue'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  ElMessage.success('Berhasil keluar')
  router.push('/admin/login')
}
</script>
