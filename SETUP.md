# MedConnect Backend Setup Guide

## Quick Start Guide

### 1. Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### 2. Installation Steps

#### Step 1: Install Dependencies
```bash
npm install
```

#### Step 2: Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE medconnect_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Option A: Use Sequelize auto-sync (Development)
   - Set environment variables in `.env`
   - Run `npm start` - tables will be created automatically

3. Option B: Use SQL schema file (Production Recommended)
   ```bash
   mysql -u root -p medconnect_db < database.sql
   ```

#### Step 3: Configure Environment Variables

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and fill in:
- Database credentials
- JWT secret (use a strong random string)
- Email configuration (for Nodemailer)
- Chapa API keys (for payment integration)

#### Step 4: Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will start on `http://localhost:3000` (or your configured PORT)

### 3. Verify Installation

Test the health endpoint:
```bash
curl http://localhost:3000/api/v1/health
```

Expected response:
```json
{
  "success": true,
  "message": "MedConnect API is running",
  "version": "v1",
  "timestamp": "2024-..."
}
```

### 4. Create First Admin User

You can create an admin user via API or directly in the database:

**Via API:**
```bash
POST /api/v1/auth/register
{
  "name": "Admin User",
  "email": "admin@medconnect.com",
  "phone": "+251911234567",
  "password": "admin123",
  "role": "admin"
}
```

**Via SQL:**
```sql
INSERT INTO users (name, email, phone, password, role, verified)
VALUES ('Admin User', 'admin@medconnect.com', '+251911234567', '$2a$10$hashed_password_here', 'admin', true);
```

### 5. Testing

Run test suite:
```bash
npm test
```

## Common Issues

### Database Connection Error
- Check MySQL is running
- Verify database credentials in `.env`
- Ensure database exists

### Port Already in Use
- Change PORT in `.env`
- Or kill the process using the port

### Module Not Found
- Run `npm install` again
- Check `node_modules` exists

## Next Steps

1. Create test users (patient, doctor, pharmacy)
2. Verify email service is working
3. Test payment integration with Chapa sandbox
4. Configure production environment variables
5. Set up SSL certificates for HTTPS
6. Configure PM2 for process management
7. Set up Nginx reverse proxy (optional)

## Production Deployment

See README.md for detailed production deployment instructions.

