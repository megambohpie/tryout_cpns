<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Edit Soal</h1>
      <router-link to="/admin/questions">
        <el-button>
          <el-icon><ArrowLeft /></el-icon>
          Kembali
        </el-button>
      </router-link>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="bg-white shadow rounded-lg p-12 text-center">
      <el-icon class="is-loading text-4xl text-gray-400">
        <loading />
      </el-icon>
      <p class="mt-2 text-gray-500">Memuat data soal...</p>
    </div>

    <!-- Form -->
    <form v-else @submit.prevent="handleSubmit" class="bg-white shadow rounded-lg p-6 space-y-6">
      <!-- Basic Information -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Kategori *</label>
          <el-select v-model="form.category_id" placeholder="Pilih Kategori" required class="w-full">
            <el-option
              v-for="category in categories"
              :key="category.id"
              :label="category.name"
              :value="category.id"
            />
          </el-select>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Tipe Soal *</label>
          <el-select v-model="form.type_id" placeholder="Pilih Tipe" required class="w-full">
            <el-option
              v-for="type in questionTypes"
              :key="type.id"
              :label="type.name"
              :value="type.id"
            />
          </el-select>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Tingkat Kesulitan *</label>
          <el-select v-model="form.difficulty" placeholder="Pilih Kesulitan" required class="w-full">
            <el-option label="Mudah" value="easy" />
            <el-option label="Sedang" value="medium" />
            <el-option label="Sulit" value="hard" />
          </el-select>
        </div>
      </div>

      <!-- Question Text -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Pertanyaan *</label>
        <el-input
          v-model="form.question_text"
          type="textarea"
          :rows="4"
          placeholder="Tulis pertanyaan di sini..."
          required
        />
      </div>

      <!-- Options -->
      <div>
        <div class="flex justify-between items-center mb-2">
          <label class="block text-sm font-medium text-gray-700">Opsi Jawaban *</label>
          <el-button @click="addOption" type="text" size="small">
            <el-icon><Plus /></el-icon>
            Tambah Opsi
          </el-button>
        </div>
        
        <div class="space-y-2">
          <div 
            v-for="(option, index) in form.options" 
            :key="index"
            class="flex items-center space-x-2"
          >
            <span class="font-medium text-gray-600 w-8">{{ String.fromCharCode(65 + index) }}.</span>
            <el-input
              v-model="form.options[index]"
              placeholder="Tulis opsi jawaban"
              required
              class="flex-1"
            />
            <el-radio 
              v-model="form.correct_answer" 
              :label="String.fromCharCode(65 + index)"
              class="w-20"
            >
              Benar
            </el-radio>
            <el-button 
              @click="removeOption(index)" 
              type="text" 
              size="small"
              :disabled="form.options.length <= 2"
              class="text-red-600"
            >
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </div>
      </div>

      <!-- Explanation -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Penjelasan (Opsional)</label>
        <el-input
          v-model="form.explanation"
          type="textarea"
          :rows="3"
          placeholder="Jelaskan mengapa jawaban ini benar..."
        />
      </div>

      <!-- Form Actions -->
      <div class="flex justify-end space-x-4 pt-6 border-t">
        <router-link to="/admin/questions">
          <el-button>Batal</el-button>
        </router-link>
        <el-button 
          type="primary" 
          native-type="submit"
          :loading="submitting"
        >
          <el-icon><Check /></el-icon>
          {{ submitting ? 'Menyimpan...' : 'Update Soal' }}
        </el-button>
      </div>
    </form>

    <!-- Preview -->
    <div v-if="form.question_text && form.options.length > 0" class="bg-white shadow rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Preview Soal</h3>
      <div class="space-y-4">
        <div class="p-4 bg-gray-50 rounded-lg">
          <p class="font-medium text-gray-900">{{ form.question_text }}</p>
        </div>
        
        <div class="space-y-2">
          <div 
            v-for="(option, index) in form.options" 
            :key="index"
            class="flex items-center p-3 rounded-lg border"
            :class="option === form.correct_answer ? 'bg-green-50 border-green-300' : 'bg-white border-gray-200'"
          >
            <span class="font-medium mr-3">{{ String.fromCharCode(65 + index) }}.</span>
            <span>{{ option }}</span>
            <span v-if="option === form.correct_answer" class="ml-auto text-green-600 font-medium">
              (Jawaban Benar)
            </span>
          </div>
        </div>

        <div v-if="form.explanation" class="p-4 bg-blue-50 rounded-lg">
          <h4 class="font-medium text-blue-900 mb-2">Penjelasan:</h4>
          <p class="text-blue-800">{{ form.explanation }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  ArrowLeft, Plus, Delete, Check, Loading 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()
const route = useRoute()

const form = ref({
  category_id: null,
  type_id: null,
  question_text: '',
  options: ['', ''],
  correct_answer: 'A',
  explanation: '',
  difficulty: 'medium'
})

const categories = ref([])
const questionTypes = ref([])
const loading = ref(false)
const submitting = ref(false)

const fetchQuestion = async () => {
  loading.value = true
  try {
    const response = await api.get(`/questions/${route.params.id}`)
    const question = response.data.question
    
    form.value = {
      category_id: question.category_id,
      type_id: question.type_id,
      question_text: question.question_text,
      options: question.options,
      correct_answer: question.correct_answer,
      explanation: question.explanation || '',
      difficulty: question.difficulty
    }
  } catch (error) {
    console.error('Error fetching question:', error)
    ElMessage.error('Gagal memuat data soal')
    router.push('/admin/questions')
  } finally {
    loading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const response = await api.get('/questions/categories')
    categories.value = response.data.categories || []
  } catch (error) {
    console.error('Error fetching categories:', error)
  }
}

const fetchQuestionTypes = async () => {
  try {
    const response = await api.get('/questions/types')
    questionTypes.value = response.data.types || []
  } catch (error) {
    console.error('Error fetching question types:', error)
  }
}

const addOption = () => {
  if (form.value.options.length < 6) {
    form.value.options.push('')
  } else {
    ElMessage.warning('Maksimal 6 opsi jawaban')
  }
}

const removeOption = (index) => {
  if (form.value.options.length > 2) {
    form.value.options.splice(index, 1)
    
    // Update correct_answer if it was the removed option
    const correctLetter = form.value.correct_answer
    const correctIndex = correctLetter.charCodeAt(0) - 65
    
    if (correctIndex === index) {
      form.value.correct_answer = 'A'
    } else if (correctIndex > index) {
      form.value.correct_answer = String.fromCharCode(correctLetter.charCodeAt(0) - 1)
    }
  }
}

const validateForm = () => {
  if (!form.value.category_id) {
    ElMessage.error('Pilih kategori soal')
    return false
  }
  
  if (!form.value.type_id) {
    ElMessage.error('Pilih tipe soal')
    return false
  }
  
  if (!form.value.question_text.trim()) {
    ElMessage.error('Tulis pertanyaan')
    return false
  }
  
  if (form.value.options.some(option => !option.trim())) {
    ElMessage.error('Semua opsi jawaban harus diisi')
    return false
  }
  
  if (!form.value.correct_answer) {
    ElMessage.error('Pilih jawaban yang benar')
    return false
  }
  
  return true
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  submitting.value = true
  
  try {
    const questionData = {
      ...form.value,
      options: form.value.options.filter(option => option.trim())
    }

    await api.put(`/questions/${route.params.id}`, questionData)
    
    ElMessage.success('Soal berhasil diupdate')
    router.push('/admin/questions')
  } catch (error) {
    console.error('Error updating question:', error)
    ElMessage.error(error.response?.data?.message || 'Gagal mengupdate soal')
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  fetchQuestion()
  fetchCategories()
  fetchQuestionTypes()
})
</script>
