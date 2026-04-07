<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Buat Sesi Tryout Baru</h1>
      <router-link to="/admin/sessions">
        <el-button>
          <el-icon><ArrowLeft /></el-icon>
          Kembali
        </el-button>
      </router-link>
    </div>

    <!-- Form -->
    <div class="bg-white shadow rounded-lg">
      <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
        <!-- Basic Information -->
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Judul Sesi *</label>
            <el-input
              v-model="form.title"
              placeholder="Contoh: Tryout CPNS 2024 - Gelombang 1"
              required
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
            <el-input
              v-model="form.description"
              type="textarea"
              :rows="3"
              placeholder="Deskripsi singkat tentang sesi tryout ini..."
            />
          </div>
        </div>

        <!-- Session Configuration -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Durasi (menit) *</label>
            <el-input-number
              v-model="form.duration_minutes"
              :min="30"
              :max="300"
              :step="15"
              class="w-full"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Total Soal *</label>
            <el-input-number
              v-model="form.total_questions"
              :min="10"
              :max="200"
              :step="5"
              class="w-full"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Harga (Rp)</label>
            <el-input-number
              v-model="form.price"
              :min="0"
              :step="10000"
              class="w-full"
            />
            <p class="text-xs text-gray-500 mt-1">Kosongkan untuk membuat sesi gratis</p>
          </div>
        </div>

        <!-- Form Actions -->
        <div class="flex justify-end space-x-4 pt-6 border-t">
          <router-link to="/admin/sessions">
            <el-button>Batal</el-button>
          </router-link>
          <el-button 
            type="primary" 
            native-type="submit"
            :loading="loading"
          >
            <el-icon><Check /></el-icon>
            {{ loading ? 'Menyimpan...' : 'Buat Sesi' }}
          </el-button>
        </div>
      </form>
    </div>

    <!-- Preview -->
    <div v-if="form.title" class="bg-white shadow rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Preview Sesi</h3>
      <div class="space-y-4">
        <div class="p-4 bg-gray-50 rounded-lg">
          <h4 class="font-semibold text-gray-900 mb-2">{{ form.title }}</h4>
          <p v-if="form.description" class="text-gray-700">{{ form.description }}</p>
          <p v-else class="text-gray-500 italic">Tidak ada deskripsi</p>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="bg-gray-50 p-3 rounded-lg">
            <div class="text-sm text-gray-500">Durasi</div>
            <div class="font-medium">{{ form.duration_minutes || 0 }} menit</div>
          </div>
          <div class="bg-gray-50 p-3 rounded-lg">
            <div class="text-sm text-gray-500">Total Soal</div>
            <div class="font-medium">{{ form.total_questions || 0 }} soal</div>
          </div>
          <div class="bg-gray-50 p-3 rounded-lg">
            <div class="text-sm text-gray-500">Harga</div>
            <div class="font-medium">
              {{ !form.price || form.price === 0 ? 'Gratis' : `Rp ${formatPrice(form.price)}` }}
            </div>
          </div>
          <div class="bg-gray-50 p-3 rounded-lg">
            <div class="text-sm text-gray-500">Status</div>
            <div class="font-medium text-green-600">Aktif</div>
          </div>
        </div>

        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 class="font-medium text-blue-900 mb-2">
            <el-icon class="mr-2"><InfoFilled /></el-icon>
            Informasi Penting
          </h4>
          <ul class="text-sm text-blue-800 space-y-1">
            <li>Setelah membuat sesi, Anda perlu menambahkan soal secara manual</li>
            <li>Pastikan jumlah soal sesuai dengan yang ditentukan</li>
            <li>Sesi akan otomatis aktif setelah dibuat</li>
            <li>Soal akan diacak setiap user memulai tryout</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  ArrowLeft, Check, InfoFilled 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()

const form = ref({
  title: '',
  description: '',
  duration_minutes: 120,
  total_questions: 50,
  price: 0
})

const loading = ref(false)

const validateForm = () => {
  if (!form.value.title.trim()) {
    ElMessage.error('Judul sesi harus diisi')
    return false
  }
  
  if (form.value.duration_minutes < 30 || form.value.duration_minutes > 300) {
    ElMessage.error('Durasi harus antara 30-300 menit')
    return false
  }
  
  if (form.value.total_questions < 10 || form.value.total_questions > 200) {
    ElMessage.error('Total soal harus antara 10-200')
    return false
  }
  
  if (form.value.price < 0) {
    ElMessage.error('Harga tidak boleh negatif')
    return false
  }
  
  return true
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  loading.value = true
  
  try {
    const sessionData = {
      ...form.value,
      price: form.value.price || 0
    }

    const response = await api.post('/tryout/sessions', sessionData)
    
    ElMessage.success('Sesi tryout berhasil dibuat')
    
    // Redirect to add questions page
    router.push(`/admin/sessions/${response.data.session.id}/questions`)
  } catch (error) {
    console.error('Error creating session:', error)
    ElMessage.error(error.response?.data?.message || 'Gagal membuat sesi')
  } finally {
    loading.value = false
  }
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}
</script>
