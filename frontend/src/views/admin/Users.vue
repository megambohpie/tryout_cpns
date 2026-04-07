<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Manajemen User</h1>
      <div class="flex space-x-2">
        <el-button @click="fetchUsers">
          <el-icon><Refresh /></el-icon>
          Refresh
        </el-button>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total User</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.totalUsers }}</dd>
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
                <dt class="text-sm font-medium text-gray-500 truncate">User Aktif</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.activeUsers }}</dd>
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
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">User Baru (Bulan ini)</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.newUsers }}</dd>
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
          <label class="block text-sm font-medium text-gray-700 mb-1">Cari User</label>
          <el-input
            v-model="filters.search"
            placeholder="Nama, username, atau email"
            clearable
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <el-select v-model="filters.status" placeholder="Pilih Status" clearable>
            <el-option label="Aktif" value="active" />
            <el-option label="Tidak Aktif" value="inactive" />
          </el-select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Tanggal Daftar</label>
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
          <el-button @click="fetchUsers" type="primary">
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

    <!-- Users Table -->
    <div class="bg-white shadow rounded-lg">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kontak</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tryout</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal Daftar</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading">
              <td colspan="6" class="px-6 py-12 text-center">
                <el-icon class="is-loading text-4xl text-gray-400">
                  <loading />
                </el-icon>
                <p class="mt-2 text-gray-500">Memuat data...</p>
              </td>
            </tr>
            <tr v-else-if="users.length === 0">
              <td colspan="6" class="px-6 py-12 text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
                <p class="mt-2 text-gray-500">Belum ada data user</p>
              </td>
            </tr>
            <tr v-for="user in users" :key="user.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <div class="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span class="text-sm font-medium text-gray-600">
                        {{ user.full_name.charAt(0).toUpperCase() }}
                      </span>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ user.full_name }}</div>
                    <div class="text-sm text-gray-500">@{{ user.username }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ user.email }}</div>
                <div class="text-sm text-gray-500">{{ user.phone || '-' }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                  Aktif
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <div>{{ user.total_attempts || 0 }} percobaan</div>
                <div>{{ user.avg_score || 0 }}% rata-rata</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(user.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <el-dropdown @command="handleAction" trigger="click">
                  <el-button type="text" size="small">
                    <el-icon><MoreFilled /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item :command="{ action: 'view', user }">
                        <el-icon><View /></el-icon>
                        Lihat Detail
                      </el-dropdown-item>
                      <el-dropdown-item :command="{ action: 'history', user }">
                        <el-icon><Document /></el-icon>
                        Riwayat Tryout
                      </el-dropdown-item>
                      <el-dropdown-item 
                        :command="{ action: 'reset', user }"
                        class="text-orange-600"
                      >
                        <el-icon><RefreshRight /></el-icon>
                        Reset Password
                      </el-dropdown-item>
                      <el-dropdown-item 
                        :command="{ action: 'delete', user }"
                        class="text-red-600"
                      >
                        <el-icon><Delete /></el-icon>
                        Hapus User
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

    <!-- User Detail Dialog -->
    <el-dialog v-model="detailDialogVisible" title="Detail User" width="50%">
      <div v-if="selectedUser">
        <div class="space-y-4">
          <div class="flex items-center space-x-4">
            <div class="h-16 w-16 rounded-full bg-gray-300 flex items-center justify-center">
              <span class="text-xl font-medium text-gray-600">
                {{ selectedUser.full_name.charAt(0).toUpperCase() }}
              </span>
            </div>
            <div>
              <h3 class="text-lg font-medium text-gray-900">{{ selectedUser.full_name }}</h3>
              <p class="text-sm text-gray-500">@{{ selectedUser.username }}</p>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <span class="text-sm text-gray-500">Email:</span>
              <p class="font-medium">{{ selectedUser.email }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Telepon:</span>
              <p class="font-medium">{{ selectedUser.phone || '-' }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Total Percobaan:</span>
              <p class="font-medium">{{ selectedUser.total_attempts || 0 }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Skor Rata-rata:</span>
              <p class="font-medium">{{ selectedUser.avg_score || 0 }}%</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Tanggal Daftar:</span>
              <p class="font-medium">{{ formatDate(selectedUser.created_at) }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Terakhir Login:</span>
              <p class="font-medium">{{ selectedUser.last_login ? formatDate(selectedUser.last_login) : '-' }}</p>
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
  Refresh, Search, View, Document, Delete, MoreFilled, 
  RefreshRight, Loading 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()

const users = ref([])
const loading = ref(false)
const detailDialogVisible = ref(false)
const selectedUser = ref(null)

const stats = ref({
  totalUsers: 0,
  activeUsers: 0,
  newUsers: 0
})

const filters = ref({
  search: null,
  status: null,
  date_range: null
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const fetchUsers = async () => {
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

    const response = await api.get('/admin/users', { params })
    users.value = response.data.users || []
    total.value = response.data.total || 0
    
    // Update stats
    stats.value = response.data.stats || stats.value
  } catch (error) {
    console.error('Error fetching users:', error)
    ElMessage.error('Gagal memuat data user')
  } finally {
    loading.value = false
  }
}

const resetFilters = () => {
  filters.value = {
    search: null,
    status: null,
    date_range: null
  }
  currentPage.value = 1
  fetchUsers()
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchUsers()
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchUsers()
  }
}

const nextPage = () => {
  if (currentPage.value * pageSize.value < total.value) {
    currentPage.value++
    fetchUsers()
  }
}

const hasNextPage = computed(() => currentPage.value * pageSize.value < total.value)

const handleAction = async ({ action, user }) => {
  switch (action) {
    case 'view':
      selectedUser.value = user
      detailDialogVisible.value = true
      break
      
    case 'history':
      router.push(`/admin/users/${user.id}/history`)
      break
      
    case 'reset':
      await resetPassword(user)
      break
      
    case 'delete':
      await deleteUser(user)
      break
  }
}

const resetPassword = async (user) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin mereset password untuk user "${user.full_name}"?`,
      'Konfirmasi Reset Password',
      {
        confirmButtonText: 'Ya, Reset',
        cancelButtonText: 'Batal',
        type: 'warning'
      }
    )

    const response = await api.post(`/admin/users/${user.id}/reset-password`)
    
    ElMessageBox.alert(
      `Password berhasil direset. Password baru: ${response.data.new_password}`,
      'Password Berhasil Direset',
      {
        confirmButtonText: 'OK',
        type: 'success'
      }
    )
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error resetting password:', error)
      ElMessage.error('Gagal mereset password')
    }
  }
}

const deleteUser = async (user) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin menghapus user "${user.full_name}"? Tindakan ini tidak dapat dibatalkan.`,
      'Konfirmasi Hapus',
      {
        confirmButtonText: 'Ya, Hapus',
        cancelButtonText: 'Batal',
        type: 'warning'
      }
    )

    await api.delete(`/admin/users/${user.id}`)
    ElMessage.success('User berhasil dihapus')
    fetchUsers()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error deleting user:', error)
      ElMessage.error('Gagal menghapus user')
    }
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
  fetchUsers()
})
</script>
