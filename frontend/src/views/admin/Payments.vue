<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Kelola Pembayaran</h1>
      <div class="flex space-x-2">
        <el-button @click="fetchPayments">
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
              <div class="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Menunggu Verifikasi</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.pending }}</dd>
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
                <dt class="text-sm font-medium text-gray-500 truncate">Terverifikasi</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.completed }}</dd>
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
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Gagal</dt>
                <dd class="text-lg font-semibold text-gray-900">{{ stats.failed }}</dd>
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
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">Total Revenue</dt>
                <dd class="text-lg font-semibold text-gray-900">Rp {{ formatPrice(stats.totalRevenue) }}</dd>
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
          <label class="block text-sm font-medium text-gray-700 mb-1">Status Pembayaran</label>
          <el-select v-model="filters.payment_status" placeholder="Pilih Status" clearable>
            <el-option label="Menunggu Verifikasi" value="pending" />
            <el-option label="Terverifikasi" value="completed" />
            <el-option label="Gagal" value="failed" />
            <el-option label="Dikembalikan" value="refunded" />
          </el-select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Metode Pembayaran</label>
          <el-select v-model="filters.payment_method" placeholder="Pilih Metode" clearable>
            <el-option label="Transfer Bank" value="transfer" />
            <el-option label="E-Wallet" value="ewallet" />
            <el-option label="Virtual Account" value="va" />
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
          <el-button @click="fetchPayments" type="primary">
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

    <!-- Payments Table -->
    <div class="bg-white shadow rounded-lg">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sesi</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Metode</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-if="loading">
              <td colspan="8" class="px-6 py-12 text-center">
                <el-icon class="is-loading text-4xl text-gray-400">
                  <loading />
                </el-icon>
                <p class="mt-2 text-gray-500">Memuat data...</p>
              </td>
            </tr>
            <tr v-else-if="payments.length === 0">
              <td colspan="8" class="px-6 py-12 text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                <p class="mt-2 text-gray-500">Belum ada data pembayaran</p>
              </td>
            </tr>
            <tr v-for="payment in payments" :key="payment.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                #{{ payment.id }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ payment.username }}</div>
                <div class="text-sm text-gray-500">{{ payment.user_email }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ payment.session_title }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                Rp {{ formatPrice(payment.amount) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ getPaymentMethodText(payment.payment_method) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span 
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="getStatusClass(payment.payment_status)"
                >
                  {{ getStatusText(payment.payment_status) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(payment.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <el-dropdown @command="handleAction" trigger="click">
                  <el-button type="text" size="small">
                    <el-icon><MoreFilled /></el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item :command="{ action: 'view', payment }">
                        <el-icon><View /></el-icon>
                        Lihat Detail
                      </el-dropdown-item>
                      <el-dropdown-item 
                        v-if="payment.payment_status === 'pending'"
                        :command="{ action: 'verify', payment }"
                      >
                        <el-icon><Check /></el-icon>
                        Verifikasi
                      </el-dropdown-item>
                      <el-dropdown-item 
                        v-if="payment.payment_status === 'pending'"
                        :command="{ action: 'reject', payment }"
                        class="text-red-600"
                      >
                        <el-icon><Close /></el-icon>
                        Tolak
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

    <!-- Payment Detail Dialog -->
    <el-dialog v-model="detailDialogVisible" title="Detail Pembayaran" width="50%">
      <div v-if="selectedPayment">
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <span class="text-sm text-gray-500">ID Pembayaran:</span>
              <p class="font-medium">#{{ selectedPayment.id }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Tanggal:</span>
              <p class="font-medium">{{ formatDate(selectedPayment.created_at) }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">User:</span>
              <p class="font-medium">{{ selectedPayment.username }}</p>
              <p class="text-sm text-gray-500">{{ selectedPayment.user_email }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Sesi:</span>
              <p class="font-medium">{{ selectedPayment.session_title }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Jumlah:</span>
              <p class="font-medium text-lg">Rp {{ formatPrice(selectedPayment.amount) }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Metode:</span>
              <p class="font-medium">{{ getPaymentMethodText(selectedPayment.payment_method) }}</p>
            </div>
            <div>
              <span class="text-sm text-gray-500">Status:</span>
              <p class="font-medium">{{ getStatusText(selectedPayment.payment_status) }}</p>
            </div>
            <div v-if="selectedPayment.verified_by">
              <span class="text-sm text-gray-500">Diverifikasi oleh:</span>
              <p class="font-medium">{{ selectedPayment.verified_by_name }}</p>
              <p class="text-sm text-gray-500">{{ formatDate(selectedPayment.verified_at) }}</p>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Refresh, Search, View, Check, Close, MoreFilled, Loading 
} from '@element-plus/icons-vue'
import api from '@/utils/api'

const payments = ref([])
const loading = ref(false)
const detailDialogVisible = ref(false)
const selectedPayment = ref(null)

const stats = ref({
  pending: 0,
  completed: 0,
  failed: 0,
  totalRevenue: 0
})

const filters = ref({
  payment_status: null,
  payment_method: null,
  date_range: null
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const fetchPayments = async () => {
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

    const response = await api.get('/admin/payments', { params })
    payments.value = response.data.payments || []
    total.value = response.data.total || 0
    
    // Update stats
    stats.value = response.data.stats || stats.value
  } catch (error) {
    console.error('Error fetching payments:', error)
    ElMessage.error('Gagal memuat data pembayaran')
  } finally {
    loading.value = false
  }
}

const resetFilters = () => {
  filters.value = {
    payment_status: null,
    payment_method: null,
    date_range: null
  }
  currentPage.value = 1
  fetchPayments()
}

const handlePageChange = (page) => {
  currentPage.value = page
  fetchPayments()
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchPayments()
  }
}

const nextPage = () => {
  if (currentPage.value * pageSize.value < total.value) {
    currentPage.value++
    fetchPayments()
  }
}

const hasNextPage = computed(() => currentPage.value * pageSize.value < total.value)

const handleAction = async ({ action, payment }) => {
  switch (action) {
    case 'view':
      selectedPayment.value = payment
      detailDialogVisible.value = true
      break
      
    case 'verify':
      await verifyPayment(payment)
      break
      
    case 'reject':
      await rejectPayment(payment)
      break
  }
}

const verifyPayment = async (payment) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin memverifikasi pembayaran #${payment.id} sebesar Rp ${formatPrice(payment.amount)}?`,
      'Konfirmasi Verifikasi',
      {
        confirmButtonText: 'Ya, Verifikasi',
        cancelButtonText: 'Batal',
        type: 'success'
      }
    )

    await api.put(`/admin/payments/${payment.id}/verify`)
    ElMessage.success('Pembayaran berhasil diverifikasi')
    fetchPayments()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error verifying payment:', error)
      ElMessage.error('Gagal memverifikasi pembayaran')
    }
  }
}

const rejectPayment = async (payment) => {
  try {
    await ElMessageBox.confirm(
      `Apakah Anda yakin ingin menolak pembayaran #${payment.id} sebesar Rp ${formatPrice(payment.amount)}?`,
      'Konfirmasi Penolakan',
      {
        confirmButtonText: 'Ya, Tolak',
        cancelButtonText: 'Batal',
        type: 'warning'
      }
    )

    await api.put(`/admin/payments/${payment.id}/reject`)
    ElMessage.success('Pembayaran berhasil ditolak')
    fetchPayments()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('Error rejecting payment:', error)
      ElMessage.error('Gagal menolak pembayaran')
    }
  }
}

const getStatusClass = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'completed':
      return 'bg-green-100 text-green-800'
    case 'failed':
      return 'bg-red-100 text-red-800'
    case 'refunded':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'pending':
      return 'Menunggu Verifikasi'
    case 'completed':
      return 'Terverifikasi'
    case 'failed':
      return 'Gagal'
    case 'refunded':
      return 'Dikembalikan'
    default:
      return status
  }
}

const getPaymentMethodText = (method) => {
  switch (method) {
    case 'transfer':
      return 'Transfer Bank'
    case 'ewallet':
      return 'E-Wallet'
    case 'va':
      return 'Virtual Account'
    default:
      return method || '-'
  }
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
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
  fetchPayments()
})
</script>
