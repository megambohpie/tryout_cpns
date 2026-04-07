<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-primary-600">Tryout CPNS</h1>
          </div>
          <nav class="hidden md:flex space-x-8">
            <router-link to="/" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">
              Beranda
            </router-link>
            <router-link to="/tryout" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">
              Tryout
            </router-link>
            <router-link v-if="isAuthenticated" to="/history" class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">
              Riwayat
            </router-link>
          </nav>
          <div class="flex items-center space-x-4">
            <router-link v-if="!isAuthenticated" to="/login" class="text-primary-600 hover:text-primary-700 px-4 py-2 rounded-md text-sm font-medium">
              Masuk
            </router-link>
            <router-link v-if="!isAuthenticated" to="/register" class="bg-primary-600 text-white hover:bg-primary-700 px-4 py-2 rounded-md text-sm font-medium">
              Daftar
            </router-link>
            <router-link v-if="isAuthenticated && isAdmin" to="/admin" class="bg-purple-600 text-white hover:bg-purple-700 px-4 py-2 rounded-md text-sm font-medium">
              Admin Panel
            </router-link>
            <router-link v-if="isAuthenticated && !isAdmin" to="/dashboard" class="bg-primary-600 text-white hover:bg-primary-700 px-4 py-2 rounded-md text-sm font-medium">
              Dashboard
            </router-link>
          </div>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Portal Persiapan CPNS Terbaik
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Tingkatkan peluang Anda lolos seleksi CPNS dengan latihan soal berkualitas tinggi dan pembahasan lengkap.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link v-if="!isAuthenticated" to="/register" class="bg-primary-600 text-white hover:bg-primary-700 px-8 py-3 rounded-lg text-lg font-medium">
              Mulai Gratis
            </router-link>
            <router-link v-if="isAuthenticated && !isAdmin" to="/tryout" class="bg-white text-primary-600 hover:bg-gray-50 border-2 border-primary-600 px-8 py-3 rounded-lg text-lg font-medium">
              Lihat Tryout
            </router-link>
            <router-link v-if="isAuthenticated && isAdmin" to="/admin" class="bg-purple-600 text-white hover:bg-purple-700 px-8 py-3 rounded-lg text-lg font-medium">
              Admin Panel
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h2>
          <p class="text-xl text-gray-600">Fitur lengkap untuk persiapan CPNS Anda</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center p-6">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Soal Berkualitas</h3>
            <p class="text-gray-600">Kumpulan soal CPNS terupdate dan sesuai dengan kisi-kisi resmi</p>
          </div>
          <div class="text-center p-6">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Analisis Lengkap</h3>
            <p class="text-gray-600">Lihat statistik dan analisis performa Anda secara detail</p>
          </div>
          <div class="text-center p-6">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Fleksibel</h3>
            <p class="text-gray-600">Latihan kapan saja dan di mana saja sesuai waktu luang Anda</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Statistik Kami</h2>
        </div>
        <div class="grid md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">1000+</div>
            <div class="text-gray-600">Soal Latihan</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">50+</div>
            <div class="text-gray-600">Paket Tryout</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">5000+</div>
            <div class="text-gray-600">Pengguna Aktif</div>
          </div>
          <div class="text-center">
            <div class="text-4xl font-bold text-primary-600 mb-2">95%</div>
            <div class="text-gray-600">Kepuasan Pengguna</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-xl font-bold mb-4">Tryout CPNS</h3>
            <p class="text-gray-400">Portal persiapan CPNS terbaik untuk meraih impian Anda menjadi ASN.</p>
          </div>
          <div>
            <h4 class="text-lg font-semibold mb-4">Link Cepat</h4>
            <ul class="space-y-2">
              <li><router-link to="/" class="text-gray-400 hover:text-white">Beranda</router-link></li>
              <li><router-link to="/tryout" class="text-gray-400 hover:text-white">Tryout</router-link></li>
              <li><router-link to="/history" class="text-gray-400 hover:text-white">Riwayat</router-link></li>
            </ul>
          </div>
          <div>
            <h4 class="text-lg font-semibold mb-4">Kontak</h4>
            <p class="text-gray-400">Email: info@tryoutcpns.com</p>
            <p class="text-gray-400">Phone: +62 812-3456-7890</p>
          </div>
        </div>
        <div class="border-t border-gray-800 mt-8 pt-8 text-center">
          <p class="text-gray-400">&copy; 2024 Tryout CPNS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const isAdmin = computed(() => authStore.isAdmin)
</script>
