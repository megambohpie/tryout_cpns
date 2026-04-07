<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Profil Saya</h1>
      <el-button @click="editMode = !editMode" :type="editMode ? 'default' : 'primary'">
        <el-icon><Edit /></el-icon>
        {{ editMode ? 'Batal' : 'Edit Profil' }}
      </el-button>
    </div>

    <!-- Profile Form -->
    <div class="bg-white shadow rounded-lg">
      <div class="p-6">
        <!-- Avatar Section -->
        <div class="flex items-center space-x-6 mb-6">
          <div class="relative">
            <div class="h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center">
              <span class="text-3xl font-bold text-primary-600">
                {{ user.full_name?.charAt(0).toUpperCase() }}
              </span>
            </div>
            <el-button 
              v-if="editMode"
              type="text" 
              size="small" 
              class="absolute bottom-0 right-0 bg-white rounded-full shadow-md"
            >
              <el-icon><Camera /></el-icon>
            </el-button>
          </div>
          <div>
            <h2 class="text-xl font-semibold text-gray-900">{{ user.full_name }}</h2>
            <p class="text-gray-500">@{{ user.username }}</p>
          </div>
        </div>

        <!-- Form Fields -->
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <el-input
                v-model="form.full_name"
                :disabled="!editMode"
                placeholder="Masukkan nama lengkap"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <el-input
                v-model="form.username"
                :disabled="!editMode"
                placeholder="Masukkan username"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <el-input
                v-model="form.email"
                type="email"
                :disabled="!editMode"
                placeholder="Masukkan email"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon</label>
              <el-input
                v-model="form.phone"
                :disabled="!editMode"
                placeholder="Masukkan nomor telepon"
              />
            </div>
          </div>

          <!-- Password Section (only in edit mode) -->
          <div v-if="editMode" class="border-t pt-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Ubah Password</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Password Baru</label>
                <el-input
                  v-model="form.new_password"
                  type="password"
                  placeholder="Masukkan password baru (kosongkan jika tidak diubah)"
                  show-password
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password</label>
                <el-input
                  v-model="form.confirm_password"
                  type="password"
                  placeholder="Konfirmasi password baru"
                  show-password
                />
              </div>
            </div>
          </div>

          <!-- Submit Button (only in edit mode) -->
          <div v-if="editMode" class="flex justify-end space-x-4 pt-6 border-t">
            <el-button @click="editMode = false">Batal</el-button>
            <el-button type="primary" native-type="submit" :loading="loading">
              {{ loading ? 'Menyimpan...' : 'Simpan Perubahan' }}
            </el-button>
          </div>
        </form>
      </div>
    </div>

    <!-- Account Stats -->
    <div class="bg-white shadow rounded-lg">
      <div class="p-6">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Statistik Akun</h3>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div class="text-center">
            <div class="text-2xl font-bold text-primary-600">{{ stats.totalAttempts }}</div>
            <div class="text-sm text-gray-500">Total Percobaan</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-green-600">{{ stats.completedAttempts }}</div>
            <div class="text-sm text-gray-500">Selesai</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-purple-600">{{ stats.averageScore }}%</div>
            <div class="text-sm text-gray-500">Skor Rata-rata</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-bold text-yellow-600">{{ stats.studyHours }} jam</div>
            <div class="text-sm text-gray-500">Waktu Belajar</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Account Settings -->
    <div class="bg-white shadow rounded-lg">
      <div class="p-6">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Pengaturan Akun</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h4 class="font-medium text-gray-900">Notifikasi Email</h4>
              <p class="text-sm text-gray-500">Terima notifikasi tentang hasil tryout</p>
            </div>
            <el-switch v-model="settings.emailNotifications" />
          </div>
          
          <div class="flex items-center justify-between">
            <div>
              <h4 class="font-medium text-gray-900">Tampilan Dark Mode</h4>
              <p class="text-sm text-gray-500">Gunakan tampilan gelap</p>
            </div>
            <el-switch v-model="settings.darkMode" />
          </div>
          
          <div class="flex items-center justify-between">
            <div>
              <h4 class="font-medium text-gray-900">Bahasa</h4>
              <p class="text-sm text-gray-500">Pilih bahasa tampilan</p>
            </div>
            <el-select v-model="settings.language" size="small">
              <el-option label="Indonesia" value="id" />
              <el-option label="English" value="en" />
            </el-select>
          </div>
        </div>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="bg-white shadow rounded-lg border border-red-200">
      <div class="p-6">
        <h3 class="text-lg font-medium text-red-900 mb-4">Zona Berbahaya</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h4 class="font-medium text-red-900">Hapus Akun</h4>
              <p class="text-sm text-red-600">Hapus permanen akun dan semua data</p>
            </div>
            <el-button type="danger" @click="confirmDeleteAccount">
              Hapus Akun
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Edit, Camera } from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()
const authStore = useAuthStore()

const user = ref({})
const editMode = ref(false)
const loading = ref(false)

const form = ref({
  full_name: '',
  username: '',
  email: '',
  phone: '',
  new_password: '',
  confirm_password: ''
})

const stats = ref({
  totalAttempts: 0,
  completedAttempts: 0,
  averageScore: 0,
  studyHours: 0
})

const settings = ref({
  emailNotifications: true,
  darkMode: false,
  language: 'id'
})

const fetchProfile = async () => {
  try {
    const response = await authStore.getProfile()
    if (response.success) {
      user.value = response.data.user || response.data.admin
      form.value = {
        full_name: user.value.full_name,
        username: user.value.username,
        email: user.value.email,
        phone: user.value.phone || '',
        new_password: '',
        confirm_password: ''
      }
    }
  } catch (error) {
    console.error('Error fetching profile:', error)
  }
}

const fetchStats = async () => {
  try {
    const response = await api.get('/tryout/history', { 
      params: { limit: 100 } 
    })
    
    const attempts = response.data.attempts || []
    const completed = attempts.filter(a => a.status === 'completed')
    
    stats.value = {
      totalAttempts: attempts.length,
      completedAttempts: completed.length,
      averageScore: completed.length > 0 
        ? Math.round(completed.reduce((sum, a) => sum + a.score, 0) / completed.length)
        : 0,
      studyHours: Math.round(attempts.length * 2) // Mock: 2 hours per attempt
    }
  } catch (error) {
    console.error('Error fetching stats:', error)
  }
}

const validateForm = () => {
  if (!form.value.full_name.trim()) {
    ElMessage.error('Nama lengkap harus diisi')
    return false
  }
  
  if (!form.value.username.trim()) {
    ElMessage.error('Username harus diisi')
    return false
  }
  
  if (!form.value.email.trim()) {
    ElMessage.error('Email harus diisi')
    return false
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.value.email)) {
    ElMessage.error('Format email tidak valid')
    return false
  }
  
  // Validate password if provided
  if (form.value.new_password) {
    if (form.value.new_password.length < 6) {
      ElMessage.error('Password minimal 6 karakter')
      return false
    }
    
    if (form.value.new_password !== form.value.confirm_password) {
      ElMessage.error('Password dan konfirmasi password tidak cocok')
      return false
    }
  }
  
  return true
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  loading.value = true
  
  try {
    const updateData = {
      full_name: form.value.full_name,
      username: form.value.username,
      email: form.value.email,
      phone: form.value.phone
    }
    
    // Add password if provided
    if (form.value.new_password) {
      updateData.password = form.value.new_password
    }
    
    await api.put('/auth/profile', updateData)
    
    ElMessage.success('Profil berhasil diperbarui')
    editMode.value = false
    
    // Refresh profile data
    await fetchProfile()
  } catch (error) {
    console.error('Error updating profile:', error)
    ElMessage.error(error.response?.data?.message || 'Gagal memperbarui profil')
  } finally {
    loading.value = false
  }
}

const confirmDeleteAccount = () => {
  ElMessageBox.confirm(
    'Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan dan semua data akan hilang.',
    'Konfirmasi Hapus Akun',
    {
      confirmButtonText: 'Ya, Hapus',
      cancelButtonText: 'Batal',
      type: 'error'
    }
  ).then(() => {
    ElMessage.info('Fitur hapus akun akan segera tersedia')
  }).catch(() => {
    // User cancelled
  })
}

// Watch for edit mode changes
watch(editMode, (newValue) => {
  if (!newValue) {
    // Reset form to original values when canceling edit
    fetchProfile()
  }
})

onMounted(() => {
  fetchProfile()
  fetchStats()
})
</script>
