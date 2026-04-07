# Tryout CPNS

Aplikasi web tryout CPNS dengan arsitektur Next.js (backend) dan Vue 3 (frontend) dengan database MySQL.

## Fitur

### User Features
- Registrasi dan login user dengan JWT token
- Dashboard pribadi
- Akses ke berbagai paket tryout
- Riwayat tryout dengan analisis performa
- Soal acak untuk setiap tipe

### Admin Features
- Multi-role admin system:
  - **Superadmin**: Akses penuh ke semua fitur
  - **Payment**: Mengelola pembayaran
  - **Content**: Mengelola soal dan sesi tryout
- Manajemen soal (create, read, update, delete)
- Manajemen sesi tryout
- Manajemen pembayaran
- Manajemen user dan admin

### Technical Features
- JWT Authentication
- Role-based access control (RBAC)
- RESTful API
- Responsive design dengan Tailwind CSS
- Random question generation
- Real-time scoring system

## Struktur Proyek

```
tryout_cpns/
backend/                 # Next.js API
  config/
    database.js         # Koneksi database MySQL
  controllers/
    authController.js   # User authentication
    adminAuthController.js # Admin authentication
    questionController.js # Question management
    tryoutController.js  # Tryout sessions & attempts
  middleware/
    auth.js             # JWT middleware
    validation.js       # Input validation
  routes/
    auth.js             # User auth routes
    admin.js            # Admin auth routes
    questions.js        # Question management routes
    tryout.js           # Tryout routes
  database/
    schema.sql          # Database schema
  server.js            # Main server file
  package.json

frontend/               # Vue 3 SPA
  src/
    components/
    views/
      auth/             # Login & register pages
      admin/            # Admin panel pages
      tryout/           # Tryout pages
    stores/
      auth.js           # Pinia auth store
    router/
      index.js          # Vue Router config
    utils/
      api.js            # Axios configuration
  package.json
  vite.config.js
  tailwind.config.js
```

## Instalasi

### Backend Setup

1. Clone repository
2. Masuk ke folder backend
3. Install dependencies:
```bash
cd backend
npm install
```

4. Setup database:
```bash
# Import database schema ke MySQL
mysql -u root -p tryout_cpns < database/schema.sql
```

5. Copy file environment:
```bash
cp .env.example .env
```

6. Edit `.env` file dengan konfigurasi Anda:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=tryout_cpns
JWT_SECRET=your_jwt_secret
PORT=3001
FRONTEND_URL=http://localhost:3000
```

7. Jalankan server:
```bash
npm run dev
```

### Frontend Setup

1. Masuk ke folder frontend
2. Install dependencies:
```bash
cd frontend
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

## Default Admin

Username: `superadmin`
Password: `admin123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Admin Authentication
- `POST /api/admin/login` - Admin login
- `GET /api/admin/profile` - Get admin profile
- `GET /api/admin/all` - Get all admins (superadmin only)

### Questions
- `GET /api/questions` - Get all questions
- `POST /api/questions` - Create question (admin only)
- `GET /api/questions/:id` - Get question by ID
- `PUT /api/questions/:id` - Update question (admin only)
- `DELETE /api/questions/:id` - Delete question (admin only)
- `GET /api/questions/categories` - Get question categories
- `GET /api/questions/types` - Get question types
- `GET /api/questions/random` - Get random questions

### Tryout
- `GET /api/tryout/sessions` - Get all tryout sessions
- `POST /api/tryout/sessions` - Create session (admin only)
- `GET /api/tryout/sessions/:id` - Get session details
- `POST /api/tryout/attempts` - Start attempt
- `POST /api/tryout/answers` - Submit answer
- `PUT /api/tryout/attempts/:id/finish` - Finish attempt
- `GET /api/tryout/history` - Get user history

## Database Schema

### Tables
- `users` - User data
- `admins` - Admin data dengan roles
- `question_categories` - Kategori soal (TWK, TIU, TKP)
- `question_types` - Tipe soal (Multiple Choice, True/False, Essay)
- `questions` - Data soal
- `tryout_sessions` - Sesi tryout
- `tryout_session_questions` - Relasi sesi dan soal
- `user_attempts` - Riwayat tryout user
- `user_answers` - Jawaban user
- `payments` - Data pembayaran

## Role Permissions

### Superadmin
- Akses penuh ke semua fitur
- Manajemen admin lainnya
- Manajemen user
- Manajemen pembayaran
- Manajemen konten

### Payment Admin
- Verifikasi pembayaran
- Laporan pembayaran
- Manajemen transaksi

### Content Admin
- Manajemen soal
- Manajemen sesi tryout
- Analisis performa soal

## Teknologi

### Backend
- Node.js
- Express.js (via Next.js API routes)
- MySQL
- JWT
- bcryptjs
- express-validator

### Frontend
- Vue 3
- Pinia (state management)
- Vue Router
- Axios
- Tailwind CSS
- Element Plus (UI components)
- Vite

## Deployment

### Backend
1. Build aplikasi: `npm run build`
2. Jalankan dengan PM2: `pm2 start server.js --name tryout-cpns-api`

### Frontend
1. Build aplikasi: `npm run build`
2. Deploy ke web server (Nginx, Apache, atau Vercel)

## Contributing

1. Fork repository
2. Buat branch baru: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add some feature'`
4. Push ke branch: `git push origin feature/your-feature`
5. Submit pull request

## License

MIT License
