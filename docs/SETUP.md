# SPARS Setup Guide

This guide will help you set up the SPARS (Supervision Performance Assessment & Recognition Strategy) application for the Uganda Ministry of Health.

## Prerequisites

Before starting, ensure you have the following installed:

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **PostgreSQL 14+** - [Download here](https://www.postgresql.org/download/)
- **Git** - [Download here](https://git-scm.com/downloads)

## Quick Start

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd spars_moh
```

### 2. Database Setup

#### Create Database
```sql
-- Connect to PostgreSQL as superuser
createdb spars_moh
```

#### Set Database Password
```sql
-- In PostgreSQL shell
ALTER USER postgres PASSWORD 'your_secure_password';
```

### 3. Backend Setup

```bash
cd backend
npm install
```

#### Configure Environment
```bash
# Copy environment file
copy .env.example .env

# Edit .env file with your database credentials
# DB_PASSWORD=your_secure_password
```

#### Initialize Database
```bash
# Run migrations
npm run db:migrate

# Seed sample data
npm run db:seed
```

#### Start Backend
```bash
npm run dev
```

Backend will run at: http://localhost:3001

### 4. Frontend Setup

```bash
cd ../frontend
npm install
```

#### Configure Environment
```bash
# Copy environment file
copy .env.example .env
```

#### Start Frontend
```bash
npm run dev
```

Frontend will run at: http://localhost:5173

## Sample Login Credentials

After seeding the database, you can login with:

- **Admin**: `admin` / `AdminPass123!`
- **Manager**: `manager` / `ManagerPass123!`
- **Analyst**: `analyst` / `AnalystPass123!`
- **User**: `user` / `UserPass123!`

## PWA Features

The application includes:
- ✅ Offline support via service workers
- ✅ App-like experience on mobile devices
- ✅ Push notifications (configurable)
- ✅ Install prompt for home screen

## Production Deployment

### Environment Variables

**Backend (.env)**:
```env
NODE_ENV=production
JWT_SECRET=your_very_secure_secret_key
DB_PASSWORD=your_production_db_password
CORS_ORIGIN=https://your-domain.com
```

**Frontend (.env.production)**:
```env
VITE_API_BASE_URL=https://api.your-domain.com/api
```

### Build Commands

```bash
# Frontend
cd frontend
npm run build

# Backend (no build needed, uses Node.js directly)
cd backend
npm start
```

## Security Notes

1. **Change default passwords** in production
2. **Use HTTPS** in production
3. **Set strong JWT secrets**
4. **Configure proper CORS origins**
5. **Enable database SSL** in production
6. **Set up proper firewall rules**

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in .env
- Ensure database exists

### Port Conflicts
- Frontend default: 5173
- Backend default: 3001
- Change ports in package.json or .env if needed

### PWA Not Working
- Ensure you're using HTTPS (or localhost)
- Check service worker registration
- Verify manifest.json is accessible

## Support

For technical support, contact the Uganda Ministry of Health IT Department.

---

© 2025 Uganda Ministry of Health. All rights reserved.
