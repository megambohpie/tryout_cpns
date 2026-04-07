# Tryout CPNS - Installation Guide

## Prerequisites
- Node.js (v16 or higher)
- MySQL Server
- Git

## Quick Start

### 1. Clone and Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

### 2. Setup Database
```bash
# Import the database schema
mysql -u root -p tryout_cpns < database/schema.sql
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

## Default Credentials
- **Superadmin**: `superadmin` / `admin123`
- **User**: Register through the app

## Features Implemented
- User authentication with JWT
- Multi-role admin system
- Question management
- Tryout sessions
- Payment system
- User history tracking
- Responsive UI with Tailwind CSS

## Architecture
- **Backend**: Next.js with Express
- **Frontend**: Vue 3 + Vite
- **Database**: MySQL
- **UI**: Element Plus + Tailwind CSS
