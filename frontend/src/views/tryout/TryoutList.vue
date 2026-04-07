<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Sesi Tryout</h1>
      <div class="flex space-x-2">
        <el-button @click="fetchSessions">
          <el-icon><Refresh /></el-icon>
          Refresh
        </el-button>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white shadow rounded-lg p-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
          <el-select v-model="filters.category" placeholder="Pilih Kategori" clearable>
            <el-option label="Semua Kategori" value="" />
            <el-option label="TWK (Tes Wawasan Kebangsaan)" value="TWK" />
            <el-option label="TIU (Tes Intelegensi Umum)" value="TIU" />
            <el-option label="TKP (Tes Karakteristik Pribadi)" value="TKP" />
          </el-select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Harga</label>
          <el-select v-model="filters.price" placeholder="Pilih Harga" clearable>
            <el-option label="Semua Harga" value="" />
            <el-option label="Gratis" value="free" />
            <el-option label="Berbayar" value="paid" />
          </el-select>
        </div>
        <div class="flex items-end">
          <el-button @click="fetchSessions" type="primary">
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

    <!-- Sessions Grid -->
    <div v-if="loading" class="text-center py-12">
      <el-icon class="is-loading text-4xl text-gray-400">
        <loading />
      </el-icon>
      <p class="mt-2 text-gray-500">Memuat data...</p>
    </div>

    <div v-else-if="sessions.length === 0" class="text-center py-12">
      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <p class="mt-2 text-gray-500">Belum ada sesi tryout tersedia</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="session in sessions" 
        :key="session.id"
        class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        <div class="p-6">
          <div class="flex justify-between items-start mb-4">
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ session.title }}</h3>
              <p class="text-gray-600 text-sm line-clamp-2">{{ session.description || 'Tidak ada deskripsi' }}</p>
            </div>
            <span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
              Aktif
            </span>
          </div>

          <div class="space-y-3 mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Durasi</span>
              <span class="font-medium">{{ session.duration_minutes }} menit</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Total Soal</span>
              <span class="font-medium">{{ session.total_questions }} soal</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Harga</span>
              <span class="font-medium">
                <span v-if="session.price === 0" class="text-green-600">Gratis</span>
                <span v-else class="text-primary-600">Rp {{ formatPrice(session.price) }}</span>
              </span>
            </div>
          </div>

          <div class="border-t pt-4">
            <div class="flex items-center justify-between mb-3">
              <div class="flex -space-x-2">
                <div class="w-6 h-6 rounded-full bg-gray-300 border-2 border-white"></div>
                <div class="w-6 h-6 rounded-full bg-gray-400 border-2 border-white"></div>
                <div class="w-6 h-6 rounded-full bg-gray-500 border-2 border-white"></div>
                <div class="w-6 h-6 rounded-full bg-gray-600 border-2 border-white flex items-center justify-center">
                  <span class="text-xs text-white">+{{ session.participants || 0 }}</span>
                </div>
              </div>
              <span class="text-xs text-gray-500">{{ session.participants || 0 }} peserta</span>
            </div>

            <div class="flex space-x-2">
              <el-button 
                @click="viewDetails(session)" 
                type="text" 
                size="small"
                class="flex-1"
              >
                <el-icon><View /></el-icon>
                Detail
              </el-button>
              <el-button 
                @click="startTryout(session)" 
                type="primary" 
                size="small"
                class="flex-1"
                :disabled="hasActiveAttempt(session.id)"
              >
                <el-icon><PlayArrow /></el-icon>
                {{ hasActiveAttempt(session.id) ? 'Berjalan' : 'Mulai' }}
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Session Detail Dialog -->
    <el-dialog v-model="detailDialogVisible" title="Detail Sesi Tryout" width="60%">
      <div v-if="selectedSession">
        <div class="space-y-6">
          <div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ selectedSession.title }}</h3>
            <p class="text-gray-600">{{ selectedSession.description || 'Tidak ada deskripsi' }}</p>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Durasi</div>
              <div class="text-lg font-semibold">{{ selectedSession.duration_minutes }} menit</div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Total Soal</div>
              <div class="text-lg font-semibold">{{ selectedSession.total_questions }} soal</div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Harga</div>
              <div class="text-lg font-semibold">
                {{ selectedSession.price === 0 ? 'Gratis' : `Rp ${formatPrice(selectedSession.price)}` }}
              </div>
            </div>
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="text-sm text-gray-500 mb-1">Peserta</div>
              <div class="text-lg font-semibold">{{ selectedSession.participants || 0 }} orang</div>
            </div>
          </div>

          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 class="font-medium text-blue-900 mb-2">
              <el-icon class="mr-2"><InfoFilled /></el-icon>
              Informasi Penting
            </h4>
            <ul class="text-sm text-blue-800 space-y-1">
              <li>Waktu pengerjaan: {{ selectedSession.duration_minutes }} menit</li>
              <li>Total soal: {{ selectedSession.total_questions }} soal</li>
              <li>Soal akan diacak setiap sesi</li>
              <li>Hasil akan ditampilkan setelah selesai</li>
              <li v-if="selectedSession.price > 0">Pembayaran diperlukan sebelum memulai</li>
            </ul>
          </div>

          <div class="flex justify-end space-x-3">
            <el-button @click="detailDialogVisible = false">Tutup</el-button>
            <el-button 
              type="primary" 
              @click="startTryout(selectedSession)"
              :disabled="hasActiveAttempt(selectedSession.id)"
            >
              {{ hasActiveAttempt(selectedSession.id) ? 'Sesi Sedang Berjalan' : 'Mulai Tryout' }}
            </el-button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  Refresh, Search, View, PlayArrow, InfoFilled, Loading 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()

const sessions = ref([])
const loading = ref(false)
const detailDialogVisible = ref(false)
const selectedSession = ref(null)
const activeAttempts = ref([])

const filters = ref({
  category: '',
  price: ''
})

const fetchSessions = async () => {
  loading.value = true
  try {
    const params = {
      is_active: true,
      ...filters.value
    }
    
    // Remove empty values
    Object.keys(params).forEach(key => {
      if (params[key] === '') {
        delete params[key]
      }
    })

    const response = await api.get('/tryout/sessions', { params })
    sessions.value = response.data.sessions || []
    
    // Fetch active attempts
    await fetchActiveAttempts()
  } catch (error) {
    console.error('Error fetching sessions:', error)
    ElMessage.error('Gagal memuat data sesi')
  } finally {
    loading.value = false
  }
}

const fetchActiveAttempts = async () => {
  try {
    const response = await api.get('/tryout/history', { 
      params: { status: 'in_progress' } 
    })
    activeAttempts.value = response.data.attempts || []
  } catch (error) {
    console.error('Error fetching active attempts:', error)
  }
}

const resetFilters = () => {
  filters.value = {
    category: '',
    price: ''
  }
  fetchSessions()
}

const viewDetails = (session) => {
  selectedSession.value = session
  detailDialogVisible.value = true
}

const hasActiveAttempt = (sessionId) => {
  return activeAttempts.value.some(attempt => attempt.session_id === sessionId)
}

const startTryout = async (session) => {
  if (hasActiveAttempt(session.id)) {
    ElMessage.warning('Anda memiliki sesi tryout yang sedang berjalan')
    return
  }

  try {
    // Check if payment is required
    if (session.price > 0) {
      const response = await api.get('/tryout/payments/check', { 
        params: { session_id: session.id } 
      })
      
      if (!response.data.has_paid) {
        ElMessage.warning('Anda perlu melakukan pembayaran terlebih dahulu')
        return
      }
    }

    // Start attempt
    const attemptResponse = await api.post('/tryout/attempts', { 
      session_id: session.id 
    })
    
    ElMessage.success('Tryout dimulai!')
    router.push(`/tryout/${session.id}/start`)
  } catch (error) {
    console.error('Error starting tryout:', error)
    ElMessage.error(error.response?.data?.message || 'Gagal memulai tryout')
  }
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

onMounted(() => {
  fetchSessions()
})
</script>
