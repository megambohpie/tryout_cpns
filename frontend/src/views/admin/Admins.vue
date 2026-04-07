<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Manajemen Admin</h1>
      <div class="flex space-x-2">
        <el-button @click="showCreateDialog = true" type="primary">
          <el-icon><Plus /></el-icon>
          Tambah Admin
        </el-button>
        <el-button @click="fetchAdmins">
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
              <div class="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total Admin</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.totalAdmins }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-red-500 rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Superadmin</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.superAdmins }}</dd>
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
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Payment Admin</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.paymentAdmins }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Content Admin</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.contentAdmins }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Admins Table -->
    <div class="bg-white shadow rounded-lg">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Admin</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kontak</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal Dibuat</th>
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
            <tr v-else-if="admins.length === 0">
              <td colspan="6" class="px-6 py-12 text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
                <p class="mt-2 text-gray-500">Belum ada data admin</p>
              </td>
            </tr>
            <tr v-for="admin in admins" :key="admin.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <div class="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <span class="text-sm font-medium text-purple-600">
                        {{ admin.full_name.charAt(0).toUpperCase() }}
                      </span>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ admin.full_name }}</div>
                    <div class="text-sm text-gray-500">@{{ admin.username }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="getRoleClass(admin.role)"
                >
                  {{ getRoleText(admin.role) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ admin.email }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                  Aktif
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(admin.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <el-dropdown @command="handleAction" trigger="click">
                  <el-button type="text" size="small">
                    <el-icon><MoreFilled /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item :command="{ action: 'view', admin }">
                        <el-icon><View /></el-icon>
                        Lihat Detail
                      </el-dropdown-item>
                      <el-dropdown-item :command="{ action: 'reset', admin }" class="text-orange-600">
                        <el-icon><RefreshRight /></el-icon>
                        Reset Password
                      </el-dropdown-item>
                      <el-dropdown-item 
                        v-if="admin.role !== 'superadmin' && admin.id !== currentAdminId"
                        :command="{ action: 'delete', admin }"
                        class="text-red-600"
                      >
                        <el-icon><Delete /></el-icon>
                        Hapus Admin
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Create Admin Dialog -->
    <el-dialog v-model="showCreateDialog" title="Tambah Admin Baru" width="50%">
      <form @submit.prevent="createAdmin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
          <el-input
            v-model="newAdmin.full_name"
            placeholder="Masukkan nama lengkap"
            required
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Username *</label>
          <el-input
            v-model="newAdmin.username"
            placeholder="Masukkan username"
            required
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <el-input
            v-model="newAdmin.email"
            type="email"
            placeholder="Masukkan email"
            required
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Role *</label>
          <el-select v-model="newAdmin.role" placeholder="Pilih Role" required class="w-full">
            <el-option label="Superadmin" value="superadmin" />
            <el-option label="Payment Admin" value="payment" />
            <el-option label="Content Admin" value="content" />
          </el-select>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Password *</label>
          <el-input
            v-model="newAdmin.password"
            type="password"
            placeholder="Masukkan password (minimal 6 karakter)"
            required
          />
        </div>
      </form>
      
      <template #footer>
        <div class="flex justify-end space-x-2">
          <el-button @click="showCreateDialog = false">Batal</el-button>
          <el-button type="primary" @click="createAdmin" :loading="creating">
            {{ creating ? 'Menyimpan...' : 'Buat Admin' }}
          </el-button>
        </div>
      </template>
    </el-dialog>

    <!-- Admin Detail Dialog -->
    <el-dialog v-model="detailDialogVisible" title="Detail Admin" width="50%">
      <div v-if="selectedAdmin">
        <div class="space-y-4">
          <div class="flex items-center space-x-4">
            <div class="h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center">
              <span class="text-xl font-medium text-purple-600">
                {{ selectedAdmin.full_name.charAt(0).toUpperCase() }}
              </span>
            </div>
            <div>
              <h3 class="text-lg font-medium text-gray-900">{{ selectedAdmin.full_name }}</h3>
              <p class="text-sm text-gray-500">@{{ selectedAdmin.username }}</p>
              <span 
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                :class="getRoleClass(selectedAdmin.role)"
              >
                {{ getRoleText(selectedAdmin.role) }}
              </span>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <span class="text-sm text-gray-500">Email:</span>
              <p class="font-medium">{{ selectedAdmin.email }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Status:</span>
              <p class="font-medium">Aktif</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Tanggal Dibuat:</span>
              <p class="font-medium">{{ formatDate(selectedAdmin.created_at) }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Terakhir Login:</span>
              <p class="font-medium">{{ selectedAdmin.last_login ? formatDate(selectedAdmin.last_login) : '-' }}</p>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Plus, Refresh, View, Delete, MoreFilled, RefreshRight, Loading 
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/utils/api'

const authStore = useAuthStore()

const admins = ref([])
const loading = ref(false)
const detailDialogVisible = ref(false)
const selectedAdmin = ref(null)
const showCreateDialog = ref(false)
const creating = ref(false)

const stats = ref({
  totalAdmins: 0,
  superAdmins: 0,
  paymentAdmins: 0,
  contentAdmins: 0
})

const newAdmin = ref({
  full_name: '',
  username: '',
  email: '',
  role: '',
  password: ''
})

const currentAdminId = computed(() => authStore.currentUser?.id)

const fetchAdmins = async () => {
  loading.value = true
  try {
    const response = await api.get('/admin/all')
    admins.value = response.data.admins || []
    
    // Calculate stats
    stats.value = {
      totalAdmins: admins.value.length,
      superAdmins: admins.value.filter(a => a.role === 'superadmin').length,
      paymentAdmins: admins.value.filter(a => a.role === 'payment').length,
      contentAdmins: admins.value.filter(a => a.role === 'content').length
    }
  } catch (error) {
    console.error('Error fetching admins:', error)
    ElMessage.error('Gagal memuat data admin')
  } finally {
    loading.value = false
  }
}

const createAdmin = async () => {
  if (!newAdmin.value.full_name || !newAdmin.value.username || !newAdmin.value.email || !newAdmin.value.role || !newAdmin.value.password) {
    ElMessage.error('Semua field harus diisi')
    return
  }

  if (newAdmin.value.password.length < 6) {
    ElMessage.error('Password minimal 6 karakter')
    return
  }

  creating.value = true
  
  try {
    await api.post('/admin/register', newAdmin.value)
    
    ElMessage.success('Admin berhasil dibuat')
    showCreateDialog.value = false
    
    // Reset form
    newAdmin.value = {
      full_name: '',
      username: '',
      email: '',
      role: '',
      password: ''
    }
    
    fetchAdmins()
  } catch (error) {
    console.error('Error creating admin:', error)
    ElMessage.error(error.response?.data?.message || 'Gagal membuat admin')
  } finally {
    creating.value = false
  }
}

const handleAction = async ({ action, admin }) => {
  switch (action) {
    case 'view':
      selectedAdmin.value = admin
      detailDialogVisible.value = true
      break
      
    case 'reset':
      await resetPassword(admin)
      break
      
    case 'delete':
      await deleteAdmin(admin)
      break
  }
}

const resetPassword = async (admin) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin mereset password untuk admin "${admin.full_name}"?`,
      'Konfirmasi Reset Password',
      {
        confirmButtonText: 'Ya, Reset',
        cancelButtonText: 'Batal',
        type: 'warning'
      }
    )

    const response = await api.post(`/admin/admins/${admin.id}/reset-password`)
    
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

const deleteAdmin = async (admin) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin menghapus admin "${admin.full_name}"? Tindakan ini tidak dapat dibatalkan.`,
      'Konfirmasi Hapus',
      {
        confirmButtonText: 'Ya, Hapus',
        cancelButtonText: 'Batal',
        type: 'warning'
      }
    )

    await api.delete(`/admin/admins/${admin.id}`)
    ElMessage.success('Admin berhasil dihapus')
    fetchAdmins()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error deleting admin:', error)
      ElMessage.error('Gagal menghapus admin')
    }
  }
}

const getRoleClass = (role) => {
  switch (role) {
    case 'superadmin':
      return 'bg-red-100 text-red-800'
    case 'payment':
      return 'bg-green-100 text-green-800'
    case 'content':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getRoleText = (role) => {
  switch (role) {
    case 'superadmin':
      return 'Superadmin'
    case 'payment':
      return 'Payment Admin'
    case 'content':
      return 'Content Admin'
    default:
      return role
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
  fetchAdmins()
})
</script>
