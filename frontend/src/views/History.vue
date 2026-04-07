<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Riwayat Tryout</h1>
      <div class="flex space-x-2">
        <el-button @click="exportHistory">
          <el-icon><Download /></el-icon>
          Export
        </el-button>
        <el-button @click="fetchHistory">
          <el-icon><Refresh /></el-icon>
          Refresh
        </el-button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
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
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Selesai</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.completedAttempts }}</dd>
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
              <div class="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Skor Tertinggi</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.highestScore }}%</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white shadow rounded-lg p-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <el-select v-model="filters.status" placeholder="Pilih Status" clearable>
            <el-option label="Semua Status" value="" />
            <el-option label="Selesai" value="completed" />
            <el-option label="Berjalan" value="in_progress" />
            <el-option label="Ditinggalkan" value="abandoned" />
          </el-select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Rentang Skor</label>
          <el-select v-model="filters.scoreRange" placeholder="Pilih Rentang Skor" clearable>
            <el-option label="Semua Skor" value="" />
            <el-option label="0-50" value="0-50" />
            <el-option label="51-70" value="51-70" />
            <el-option label="71-85" value="71-85" />
            <el-option label="86-100" value="86-100" />
          </el-select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
          <el-date-picker
            v-model="filters.date_range"
            type="daterange"
            range-separator="s/d"
            start-placeholder="Tanggal mulai"
            end-placeholder="Tanggal selesai"
            format="DD/MM/YYYY"
            value-format="YYYY-MM-DD"
          />
        </div>
        <div class="flex items-end">
          <el-button @click="fetchHistory" type="primary">
            <el-icon><Search /></el-icon>
            Cari
          </el-button>
          <el-button @click="resetFilters">
            <el-icon><Refresh /></el-icon>
            Reset
          </el-button>
        </div>
      </div>
    </div>

    <!-- History Table -->
    <div class="bg-white shadow rounded-lg">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sesi Tryout</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Skor</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jawaban</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durasi</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading">
              <td colspan="7" class="px-6 py-12 text-center">
                <el-icon class="is-loading text-4xl text-gray-400">
                  <loading />
                </el-icon>
                <p class="mt-2 text-gray-500">Memuat data...</p>
              </td>
            </tr>
            <tr v-else-if="attempts.length === 0">
              <td colspan="7" class="px-6 py-12 text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
                <p class="mt-2 text-gray-500">Belum ada riwayat tryout</p>
                <router-link to="/tryout" class="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700">
                  Mulai Tryout
                </router-link>
              </td>
            </tr>
            <tr v-for="attempt in attempts" :key="attempt.id">
              <td class="px-6 py-4">
                <div class="text-sm font-medium text-gray-900">{{ attempt.title }}</div>
                <div class="text-sm text-gray-500">{{ attempt.duration_minutes }} menit</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="getStatusClass(attempt.status)"
                >
                  {{ getStatusText(attempt.status) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div v-if="attempt.status === 'completed'" class="text-sm font-medium text-gray-900">
                  {{ attempt.score }}%
                </div>
                <div v-else class="text-sm text-gray-500">-</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ attempt.correct_answers || 0 }}/{{ attempt.total_questions }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ calculateDuration(attempt) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(attempt.started_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <el-button @click="viewDetails(attempt)" type="text" size="small">
                  <el-icon><View /></el-icon>
                </el-button>
                <el-button 
                  v-if="attempt.status === 'in_progress'"
                  @click="continueAttempt(attempt)" 
                  type="text" 
                  size="small"
                  class="text-green-600"
                >
                  <el-icon><PlayArrow /></el-icon>
                </el-button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
        <div class="flex-1 flex justify-between sm:hidden">
          <el-button :disabled="currentPage === 1" @click="prevPage" size="small">
            Previous
          </el-button>
          <el-button :disabled="!hasNextPage" @click="nextPage" size="small">
            Next
          </el-button>
        </div>
        <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p class="text-sm text-gray-700">
              Menampilkan <span class="font-medium">{{ (currentPage - 1) * pageSize + 1 }}</span> hingga
              <span class="font-medium">{{ Math.min(currentPage * pageSize, total) }}</span> dari
              <span class="font-medium">{{ total }}</span> hasil
            </p>
          </div>
          <div>
            <el-pagination
              v-model:current-page="currentPage"
              :page-size="pageSize"
              :total="total"
              @current-change="handlePageChange"
              layout="prev, pager, next"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Attempt Detail Dialog -->
    <el-dialog v-model="detailDialogVisible" title="Detail Riwayat" width="80%">
      <div v-if="selectedAttempt">
        <div class="space-y-6">
          <!-- Summary -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Skor</div>
              <div class="text-2xl font-bold text-gray-900">
                {{ selectedAttempt.score || '-' }}%
              </div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Jawaban Benar</div>
              <div class="text-2xl font-bold text-gray-900">
                {{ selectedAttempt.correct_answers || 0 }}/{{ selectedAttempt.total_questions }}
              </div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Durasi</div>
              <div class="text-2xl font-bold text-gray-900">
                {{ calculateDuration(selectedAttempt) }}
              </div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Status</div>
              <div class="text-lg font-bold">
                <span 
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="getStatusClass(selectedAttempt.status)"
                >
                  {{ getStatusText(selectedAttempt.status) }}
                </span>
              </div>
            </div>
          </div>

          <!-- Answer Details -->
          <div v-if="selectedAttempt.answers && selectedAttempt.answers.length > 0">
            <h4 class="font-medium text-gray-900 mb-4">Detail Jawaban</h4>
            <div class="space-y-3 max-h-96 overflow-y-auto">
              <div 
                v-for="(answer, index) in selectedAttempt.answers" 
                :key="answer.id"
                class="border rounded-lg p-4"
                :class="answer.is_correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'"
              >
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <div class="flex items-center mb-2">
                      <span class="font-medium text-gray-900 mr-2">Soal {{ index + 1 }}</span>
                      <span 
                        class="px-2 py-1 text-xs font-semibold rounded"
                        :class="answer.is_correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
                      >
                        {{ answer.is_correct ? 'Benar' : 'Salah' }}
                      </span>
                    </div>
                    <p class="text-gray-700 mb-2">{{ answer.question_text }}</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div>
                        <span class="text-sm text-gray-500">Jawaban Anda:</span>
                        <p class="font-medium">{{ answer.user_answer }}</p>
                      </div>
                      <div>
                        <span class="text-sm text-gray-500">Jawaban Benar:</span>
                        <p class="font-medium text-green-600">{{ answer.correct_answer }}</p>
                      </div>
                    </div>
                    <div v-if="answer.explanation" class="mt-3 p-3 bg-blue-50 rounded-lg">
                      <span class="text-sm text-blue-700 font-medium">Penjelasan:</span>
                      <p class="text-blue-700 text-sm mt-1">{{ answer.explanation }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  Download, Refresh, Search, View, PlayArrow, Loading 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()

const attempts = ref([])
const loading = ref(false)
const detailDialogVisible = ref(false)
const selectedAttempt = ref(null)

const stats = ref({
  totalAttempts: 0,
  completedAttempts: 0,
  averageScore: 0,
  highestScore: 0
})

const filters = ref({
  status: '',
  scoreRange: '',
  date_range: null
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const fetchHistory = async () => {
  loading.value = true
  try {
    const params = {
      page: currentPage.value,
      limit: pageSize.value,
      ...filters.value
    }
    
    // Remove null values
    Object.keys(params).forEach(key => {
      if (params[key] === null || params[key] === '') {
        delete params[key]
      }
    })

    // Handle date range
    if (filters.value.date_range && filters.value.date_range.length === 2) {
      params.start_date = filters.value.date_range[0]
      params.end_date = filters.value.date_range[1]
    }
    delete params.date_range

    const response = await api.get('/tryout/history', { params })
    attempts.value = response.data.attempts || []
    total.value = response.data.total || 0
    
    // Update stats
    updateStats()
  } catch (error) {
    console.error('Error fetching history:', error)
    ElMessage.error('Gagal memuat riwayat')
  } finally {
    loading.value = false
  }
}

const updateStats = () => {
  const completed = attempts.value.filter(a => a.status === 'completed')
  
  stats.value = {
    totalAttempts: attempts.value.length,
    completedAttempts: completed.length,
    averageScore: completed.length > 0 
      ? Math.round(completed.reduce((sum, a) => sum + a.score, 0) / completed.length)
      : 0,
    highestScore: completed.length > 0
      ? Math.max(...completed.map(a => a.score))
      : 0
  }
}

const resetFilters = () => {
  filters.value = {
    status: '',
    scoreRange: '',
    date_range: null
  }
  currentPage.value = 1
  fetchHistory()
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchHistory()
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchHistory()
  }
}

const nextPage = () => {
  if (currentPage.value * pageSize.value < total.value) {
    currentPage.value++
    fetchHistory()
  }
}

const hasNextPage = computed(() => currentPage.value * pageSize.value < total.value)

const viewDetails = async (attempt) => {
  try {
    const response = await api.get(`/tryout/attempts/${attempt.id}`)
    selectedAttempt.value = response.data
    detailDialogVisible.value = true
  } catch (error) {
    console.error('Error fetching attempt details:', error)
    ElMessage.error('Gagal memuat detail')
  }
}

const continueAttempt = (attempt) => {
  router.push(`/tryout/${attempt.session_id}/start`)
}

const exportHistory = () => {
  ElMessage.info('Fitur export akan segera tersedia')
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

const calculateDuration = (attempt) => {
  if (!attempt.started_at) return '-'
  
  const start = new Date(attempt.started_at)
  const end = attempt.finished_at ? new Date(attempt.finished_at) : new Date()
  const duration = Math.floor((end - start) / 1000 / 60) // in minutes
  
  if (duration < 60) {
    return `${duration} menit`
  } else {
    const hours = Math.floor(duration / 60)
    const minutes = duration % 60
    return `${hours} jam ${minutes} menit`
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
  fetchHistory()
})
</script>
