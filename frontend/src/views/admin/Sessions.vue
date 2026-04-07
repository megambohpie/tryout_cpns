<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Manajemen Sesi Tryout</h1>
      <router-link to="/admin/sessions/create">
        <el-button type="primary">
          <el-icon><Plus /></el-icon>
          Buat Sesi
        </el-button>
      </router-link>
    </div>

    <!-- Filters -->
    <div class="bg-white shadow rounded-lg p-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <el-select v-model="filters.is_active" placeholder="Pilih Status" clearable>
            <el-option label="Aktif" :value="true" />
            <el-option label="Tidak Aktif" :value="false" />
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

    <!-- Sessions Table -->
    <div class="bg-white shadow rounded-lg">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sesi</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durasi</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Soal</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harga</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dibuat Oleh</th>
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
            <tr v-else-if="sessions.length === 0">
              <td colspan="7" class="px-6 py-12 text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="mt-2 text-gray-500">Belum ada sesi tryout</p>
              </td>
            </tr>
            <tr v-for="session in sessions" :key="session.id">
              <td class="px-6 py-4">
                <div class="text-sm font-medium text-gray-900">{{ session.title }}</div>
                <div class="text-sm text-gray-500 max-w-xs truncate">{{ session.description }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ session.duration_minutes }} menit
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ session.total_questions }} soal
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span v-if="session.price === 0" class="text-green-600 font-medium">Gratis</span>
                <span v-else class="font-medium">Rp {{ formatPrice(session.price) }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="session.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
                >
                  {{ session.is_active ? 'Aktif' : 'Tidak Aktif' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ session.created_by_name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <el-dropdown @command="handleAction" trigger="click">
                  <el-button type="text" size="small">
                    <el-icon><MoreFilled /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item :command="{ action: 'view', session }">
                        <el-icon><View /></el-icon>
                        Lihat Detail
                      </el-dropdown-item>
                      <el-dropdown-item :command="{ action: 'questions', session }">
                        <el-icon><Document /></el-icon>
                        Kelola Soal
                      </el-dropdown-item>
                      <el-dropdown-item :command="{ action: 'edit', session }">
                        <el-icon><Edit /></el-icon>
                        Edit
                      </el-dropdown-item>
                      <el-dropdown-item 
                        :command="{ action: 'toggle', session }"
                        :divided="true"
                      >
                        <el-icon>
                          <component :is="session.is_active ? 'Lock' : 'Unlock'" />
                        </el-icon>
                        {{ session.is_active ? 'Nonaktifkan' : 'Aktifkan' }}
                      </el-dropdown-item>
                      <el-dropdown-item 
                        :command="{ action: 'delete', session }"
                        class="text-red-600"
                      >
                        <el-icon><Delete /></el-icon>
                        Hapus
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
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

    <!-- Session Detail Dialog -->
    <el-dialog v-model="detailDialogVisible" title="Detail Sesi Tryout" width="60%">
      <div v-if="selectedSession">
        <div class="space-y-4">
          <div>
            <h4 class="font-semibold text-gray-900 mb-2">{{ selectedSession.title }}</h4>
            <p class="text-gray-700">{{ selectedSession.description }}</p>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-gray-50 p-3 rounded-lg">
              <div class="text-sm text-gray-500">Durasi</div>
              <div class="font-medium">{{ selectedSession.duration_minutes }} menit</div>
            </div>
            <div class="bg-gray-50 p-3 rounded-lg">
              <div class="text-sm text-gray-500">Total Soal</div>
              <div class="font-medium">{{ selectedSession.total_questions }} soal</div>
            </div>
            <div class="bg-gray-50 p-3 rounded-lg">
              <div class="text-sm text-gray-500">Harga</div>
              <div class="font-medium">
                {{ selectedSession.price === 0 ? 'Gratis' : `Rp ${formatPrice(selectedSession.price)}` }}
              </div>
            </div>
            <div class="bg-gray-50 p-3 rounded-lg">
              <div class="text-sm text-gray-500">Status</div>
              <div class="font-medium">{{ selectedSession.is_active ? 'Aktif' : 'Tidak Aktif' }}</div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <span class="text-sm text-gray-500">Dibuat oleh:</span>
              <p class="font-medium">{{ selectedSession.created_by_name }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Tanggal dibuat:</span>
              <p class="font-medium">{{ formatDate(selectedSession.created_at) }}</p>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Plus, Search, Refresh, View, Edit, Delete, MoreFilled, 
  Document, Lock, Unlock, Loading 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()

const sessions = ref([])
const loading = ref(false)
const detailDialogVisible = ref(false)
const selectedSession = ref(null)

const filters = ref({
  is_active: null
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const fetchSessions = async () => {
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

    const response = await api.get('/tryout/sessions', { params })
    sessions.value = response.data.sessions || []
    total.value = response.data.total || 0
  } catch (error) {
    console.error('Error fetching sessions:', error)
    ElMessage.error('Gagal memuat data sesi')
  } finally {
    loading.value = false
  }
}

const resetFilters = () => {
  filters.value = {
    is_active: null
  }
  currentPage.value = 1
  fetchSessions()
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchSessions()
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchSessions()
  }
}

const nextPage = () => {
  if (currentPage.value * pageSize.value < total.value) {
    currentPage.value++
    fetchSessions()
  }
}

const hasNextPage = computed(() => currentPage.value * pageSize.value < total.value)

const handleAction = async ({ action, session }) => {
  switch (action) {
    case 'view':
      selectedSession.value = session
      detailDialogVisible.value = true
      break
      
    case 'questions':
      router.push(`/admin/sessions/${session.id}/questions`)
      break
      
    case 'edit':
      router.push(`/admin/sessions/${session.id}/edit`)
      break
      
    case 'toggle':
      await toggleSessionStatus(session)
      break
      
    case 'delete':
      await deleteSession(session)
      break
  }
}

const toggleSessionStatus = async (session) => {
  try {
    const newStatus = !session.is_active
    const actionText = newStatus ? 'mengaktifkan' : 'menonaktifkan'
    
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin ${actionText} sesi "${session.title}"?`,
      `Konfirmasi ${actionText === 'mengaktifkan' ? 'Aktivasi' : 'Nonaktifasi'}`,
      {
        confirmButtonText: 'Ya',
        cancelButtonText: 'Tidak',
        type: 'warning'
      }
    )

    await api.put(`/tryout/sessions/${session.id}`, { is_active: newStatus })
    ElMessage.success(`Sesi berhasil ${actionText}`)
    fetchSessions()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error toggling session status:', error)
      ElMessage.error('Gagal mengubah status sesi')
    }
  }
}

const deleteSession = async (session) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin menghapus sesi "${session.title}"?`,
      'Konfirmasi Hapus',
      {
        confirmButtonText: 'Ya',
        cancelButtonText: 'Tidak',
        type: 'warning'
      }
    )

    await api.delete(`/tryout/sessions/${session.id}`)
    ElMessage.success('Sesi berhasil dihapus')
    fetchSessions()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error deleting session:', error)
      ElMessage.error('Gagal menghapus sesi')
    }
  }
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(() => {
  fetchSessions()
})
</script>
