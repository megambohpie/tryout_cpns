<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Manajemen Soal</h1>
      <router-link to="/admin/questions/create">
        <el-button type="primary">
          <el-icon><Plus /></el-icon>
          Tambah Soal
        </el-button>
      </router-link>
    </div>

    <!-- Filters -->
    <div class="bg-white shadow rounded-lg p-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
          <el-select v-model="filters.category_id" placeholder="Pilih Kategori" clearable>
            <el-option
              v-for="category in categories"
              :key="category.id"
              :label="category.name"
              :value="category.id"
            />
          </el-select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Tipe Soal</label>
          <el-select v-model="filters.type_id" placeholder="Pilih Tipe" clearable>
            <el-option
              v-for="type in questionTypes"
              :key="type.id"
              :label="type.name"
              :value="type.id"
            />
          </el-select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Kesulitan</label>
          <el-select v-model="filters.difficulty" placeholder="Pilih Kesulitan" clearable>
            <el-option label="Mudah" value="easy" />
            <el-option label="Sedang" value="medium" />
            <el-option label="Sulit" value="hard" />
          </el-select>
        </div>
        <div class="flex items-end">
          <el-button @click="fetchQuestions" type="primary">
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

    <!-- Questions Table -->
    <div class="bg-white shadow rounded-lg">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Soal</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipe</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kesulitan</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dibuat Oleh</th>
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
            <tr v-else-if="questions.length === 0">
              <td colspan="6" class="px-6 py-12 text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <p class="mt-2 text-gray-500">Belum ada data soal</p>
              </td>
            </tr>
            <tr v-for="question in questions" :key="question.id">
              <td class="px-6 py-4">
                <div class="text-sm font-medium text-gray-900 max-w-xs truncate">
                  {{ question.question_text }}
                </div>
                <div class="text-sm text-gray-500">
                  {{ question.options?.length || 0 }} opsi
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                  {{ question.category_name }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ question.type_name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="getDifficultyClass(question.difficulty)"
                >
                  {{ getDifficultyText(question.difficulty) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ question.created_by_name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <el-button @click="viewQuestion(question)" type="text" size="small">
                  <el-icon><View /></el-icon>
                </el-button>
                <el-button @click="editQuestion(question)" type="text" size="small">
                  <el-icon><Edit /></el-icon>
                </el-button>
                <el-button @click="deleteQuestion(question)" type="text" size="small" class="text-red-600">
                  <el-icon><Delete /></el-icon>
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

    <!-- Question Detail Dialog -->
    <el-dialog v-model="dialogVisible" title="Detail Soal" width="60%">
      <div v-if="selectedQuestion">
        <div class="space-y-4">
          <div>
            <h4 class="font-semibold text-gray-900 mb-2">Pertanyaan:</h4>
            <p class="text-gray-700">{{ selectedQuestion.question_text }}</p>
          </div>
          
          <div>
            <h4 class="font-semibold text-gray-900 mb-2">Opsi Jawaban:</h4>
            <div class="space-y-2">
              <div 
                v-for="(option, index) in selectedQuestion.options" 
                :key="index"
                class="flex items-center p-2 rounded"
                :class="option === selectedQuestion.correct_answer ? 'bg-green-50 border border-green-200' : 'bg-gray-50'"
              >
                <span class="font-medium mr-2">{{ String.fromCharCode(65 + index) }}.</span>
                <span>{{ option }}</span>
                <span v-if="option === selectedQuestion.correct_answer" class="ml-auto text-green-600 text-sm font-medium">
                  (Benar)
                </span>
              </div>
            </div>
          </div>

          <div v-if="selectedQuestion.explanation">
            <h4 class="font-semibold text-gray-900 mb-2">Penjelasan:</h4>
            <p class="text-gray-700">{{ selectedQuestion.explanation }}</p>
          </div>

          <div class="grid grid-cols-3 gap-4 pt-4 border-t">
            <div>
              <span class="text-sm text-gray-500">Kategori:</span>
              <p class="font-medium">{{ selectedQuestion.category_name }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Tipe:</span>
              <p class="font-medium">{{ selectedQuestion.type_name }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Kesulitan:</span>
              <p class="font-medium">{{ getDifficultyText(selectedQuestion.difficulty) }}</p>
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
import { Plus, Search, Refresh, View, Edit, Delete, Loading } from '@element-plus/icons-vue'
import api from '@/utils/api'

const router = useRouter()

const questions = ref([])
const categories = ref([])
const questionTypes = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const selectedQuestion = ref(null)

const filters = ref({
  category_id: null,
  type_id: null,
  difficulty: null
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const fetchQuestions = async () => {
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

    const response = await api.get('/questions', { params })
    questions.value = response.data.questions || []
    total.value = response.data.total || 0
  } catch (error) {
    console.error('Error fetching questions:', error)
    ElMessage.error('Gagal memuat data soal')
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

const resetFilters = () => {
  filters.value = {
    category_id: null,
    type_id: null,
    difficulty: null
  }
  currentPage.value = 1
  fetchQuestions()
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchQuestions()
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchQuestions()
  }
}

const nextPage = () => {
  if (currentPage.value * pageSize.value < total.value) {
    currentPage.value++
    fetchQuestions()
  }
}

const hasNextPage = computed(() => currentPage.value * pageSize.value < total.value)

const viewQuestion = (question) => {
  selectedQuestion.value = question
  dialogVisible.value = true
}

const editQuestion = (question) => {
  router.push(`/admin/questions/${question.id}/edit`)
}

const deleteQuestion = async (question) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin menghapus soal "${question.question_text.substring(0, 50)}..."?`,
      'Konfirmasi Hapus',
      {
        confirmButtonText: 'Ya',
        cancelButtonText: 'Tidak',
        type: 'warning'
      }
    )

    await api.delete(`/questions/${question.id}`)
    ElMessage.success('Soal berhasil dihapus')
    fetchQuestions()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error deleting question:', error)
      ElMessage.error('Gagal menghapus soal')
    }
  }
}

const getDifficultyClass = (difficulty) => {
  switch (difficulty) {
    case 'easy':
      return 'bg-green-100 text-green-800'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800'
    case 'hard':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getDifficultyText = (difficulty) => {
  switch (difficulty) {
    case 'easy':
      return 'Mudah'
    case 'medium':
      return 'Sedang'
    case 'hard':
      return 'Sulit'
    default:
      return difficulty
  }
}

onMounted(() => {
  fetchQuestions()
  fetchCategories()
  fetchQuestionTypes()
})
</script>
