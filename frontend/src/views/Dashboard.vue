<template>
  <div class="min-h-screen bg-gray-50">
    <!-- User Header -->
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center">
            <router-link to="/" class="text-2xl font-bold text-primary-600">
              Tryout CPNS
            </router-link>
          </div>
          <nav class="hidden md:flex space-x-8">
            <router-link to="/dashboard" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">
              Dashboard
            </router-link>
            <router-link to="/tryout" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">
              Tryout
            </router-link>
            <router-link to="/history" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">
              Riwayat
            </router-link>
          </nav>
          <div class="flex items-center space-x-4">
            <el-dropdown @command="handleUserAction" trigger="click">
              <div class="flex items-center space-x-2 cursor-pointer">
                <div class="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <span class="text-sm font-medium text-primary-600">
                    {{ authStore.currentUser?.full_name?.charAt(0).toUpperCase() }}
                  </span>
                </div>
                <span class="text-sm text-gray-700">{{ authStore.currentUser?.full_name }}</span>
                <el-icon><ArrowDown /></el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <el-icon><User /></el-icon>
                    Profil
                  </el-dropdown-item>
                  <el-dropdown-item command="logout" divided>
                    <el-icon><SwitchButton /></el-icon>
                    Keluar
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="space-y-6">
        <!-- Welcome Section -->
        <div class="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg p-6 text-white">
          <h1 class="text-2xl font-bold mb-2">Selamat datang, {{ authStore.currentUser?.full_name }}!</h1>
          <p class="text-primary-100">Siap untuk mengasah kemampuan CPNS Anda hari ini?</p>
        </div>

        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Total Percobaan</dt>
                    <dd class="text-lg font-semibold text-gray-900">{{ stats.totalAttempts }}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Skor Rata-rata</dt>
                    <dd class="text-lg font-semibold text-gray-900">{{ stats.averageScore }}%</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Tertinggi</dt>
                    <dd class="text-lg font-semibold text-gray-900">{{ stats.highestScore }}%</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                    <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">Waktu Belajar</dt>
                    <dd class="text-lg font-semibold text-gray-900">{{ stats.studyTime }} jam</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-4 py-5 sm:p-6">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg leading-6 font-medium text-gray-900">Aktivitas Terbaru</h3>
              <router-link to="/history" class="text-sm text-primary-600 hover:text-primary-500">
                Lihat Semua
              </router-link>
            </div>
            
            <div v-if="loading" class="text-center py-4">
              <el-icon class="is-loading">
                <loading />
              </el-icon>
              <p class="mt-2 text-sm text-gray-500">Memuat data...</p>
            </div>

            <div v-else-if="recentAttempts.length === 0" class="text-center py-8">
              <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <p class="mt-2 text-sm text-gray-500">Belum ada aktivitas tryout</p>
              <router-link to="/tryout" class="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                Mulai Tryout
              </router-link>
            </div>

            <div v-else class="space-y-4">
              <div v-for="attempt in recentAttempts" :key="attempt.id" class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <h4 class="text-sm font-medium text-gray-900">{{ attempt.title }}</h4>
                    <span 
                      class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                      :class="getStatusClass(attempt.status)"
                    >
                      {{ getStatusText(attempt.status) }}
                    </span>
                  </div>
                  <div class="mt-1 flex items-center text-sm text-gray-500">
                    <span>{{ formatDate(attempt.started_at) }}</span>
                    <span class="mx-2">·</span>
                    <span>{{ attempt.correct_answers || 0 }}/{{ attempt.total_questions }} soal</span>
                  </div>
                </div>
                <div class="ml-4 flex-shrink-0">
                  <div v-if="attempt.status === 'completed'" class="text-lg font-semibold text-gray-900">
                    {{ attempt.score }}%
                  </div>
                  <div v-else class="text-sm text-gray-500">
                    {{ attempt.status === 'in_progress' ? 'Berjalan' : 'Ditinggalkan' }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="bg-white shadow rounded-lg">
          <div class="px-4 py-5 sm:p-6">
            <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Aksi Cepat</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <router-link to="/tryout" class="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">Mulai Tryout</div>
                  <div class="text-sm text-gray-500">Pilih sesi tryout</div>
                </div>
              </router-link>

              <router-link to="/history" class="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">Lihat Riwayat</div>
                  <div class="text-sm text-gray-500">Analisis performa</div>
                </div>
              </router-link>

              <router-link to="/profile" class="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div class="flex-shrink-0">
                  <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">Edit Profil</div>
                  <div class="text-sm text-gray-500">Perbarui data</div>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ElMessage } from 'element-plus'
import { 
  ArrowDown, User, SwitchButton, Loading 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()
const authStore = useAuthStore()

const stats = ref({
  totalAttempts: 0,
  averageScore: 0,
  highestScore: 0,
  studyTime: 0
})

const recentAttempts = ref([])
const loading = ref(false)

const fetchDashboardData = async () => {
  loading.value = true
  try {
    // Fetch user stats and recent attempts
    const response = await api.get('/tryout/history', { 
      params: { page: 1, limit: 5 } 
    })
    
    recentAttempts.value = response.data.attempts || []
    
    // Calculate stats from attempts
    const completedAttempts = recentAttempts.value.filter(a => a.status === 'completed')
    
    stats.value = {
      totalAttempts: recentAttempts.value.length,
      averageScore: completedAttempts.length > 0 
        ? Math.round(completedAttempts.reduce((sum, a) => sum + a.score, 0) / completedAttempts.length)
        : 0,
      highestScore: completedAttempts.length > 0
        ? Math.max(...completedAttempts.map(a => a.score))
        : 0,
      studyTime: Math.round(recentAttempts.value.length * 2) // Mock: 2 hours per attempt
    }
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    // Use mock data if API fails
    stats.value = {
      totalAttempts: 5,
      averageScore: 75,
      highestScore: 85,
      studyTime: 10
    }
    
    recentAttempts.value = [
      {
        id: 1,
        title: 'Tryout CPNS 2024 - Gelombang 1',
        score: 85,
        correct_answers: 42,
        total_questions: 50,
        status: 'completed',
        started_at: '2024-01-15T10:30:00Z'
      },
      {
        id: 2,
        title: 'Tryout CPNS 2024 - Gelombang 2',
        score: 78,
        correct_answers: 39,
        total_questions: 50,
        status: 'completed',
        started_at: '2024-01-14T14:20:00Z'
      }
    ]
  } finally {
    loading.value = false
  }
}

const handleUserAction = (command) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'logout':
      authStore.logout()
      ElMessage.success('Berhasil keluar')
      router.push('/login')
      break
  }
}

const getStatusClass = (status) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800'
    case 'in_progress':
      return 'bg-yellow-100 text-yellow-800'
    case 'abandoned':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'completed':
      return 'Selesai'
    case 'in_progress':
      return 'Berjalan'
    case 'abandoned':
      return 'Ditinggalkan'
    default:
      return status
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(() => {
  fetchDashboardData()
})
</script>
