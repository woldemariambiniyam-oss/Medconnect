# MedConnect - Digital Healthcare Platform

A comprehensive full-stack web and mobile system for connecting patients, doctors, and pharmacies in Ethiopia.

## 📋 Project Overview

MedConnect is a digital healthcare platform that enables:
- **Patients** to book consultations, receive digital prescriptions, find pharmacies, and make secure payments
- **Doctors** to manage consultations, issue prescriptions, and follow up with patients
- **Pharmacies** to manage inventory, fulfill orders, and generate reports
- **EFDA** to verify and approve healthcare providers
- **Admins** to manage users and monitor system analytics

## 🏗️ System Architecture

```
MedConnect/
├── backend/          # Node.js + Express + MySQL API
├── frontend-web/     # React.js Web Application
└── mobile/           # Flutter Mobile Application
```

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT
- **Payment**: Chapa API
- **Email**: Nodemailer

### Web Frontend
- **Framework**: React.js 18
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Build Tool**: Vite

### Mobile Frontend
- **Framework**: Flutter 3.0+
- **State Management**: Provider
- **HTTP Client**: Dio
- **Routing**: GoRouter
- **Notifications**: Firebase Cloud Messaging

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MySQL (v5.7+)
- npm or yarn
- Flutter SDK (for mobile app)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm start
```

Backend runs on `http://localhost:3000`

### Web Frontend Setup

```bash
cd frontend-web
npm install
# Create .env file with VITE_API_URL=http://localhost:3000/api/v1
npm run dev
```

Web app runs on `http://localhost:3001`

### Mobile App Setup

```bash
cd mobile
flutter pub get
# Update API URL in lib/services/api_service.dart
flutter run
```

## 📚 Documentation

### Backend API Documentation
See [backend/README.md](backend/README.md) for:
- API endpoints
- Database schema
- Authentication
- Deployment guide

### Web Frontend Documentation
See [frontend-web/README.md](frontend-web/README.md) for:
- Component structure
- State management
- Routing
- Build instructions

### Mobile App Documentation
See [mobile/README.md](mobile/README.md) for:
- App structure
- API integration
- Build instructions
- Deployment guide

## 🧩 Core Features

### ✅ Authentication & User Management
- JWT-based authentication
- Role-based access control (Patient, Doctor, Pharmacy, EFDA, Admin)
- Email notifications
- Password reset (placeholder)

### ✅ Patient Module
- Search and book doctor appointments
- View consultation history
- Receive and view digital prescriptions
- Search for pharmacies and medicines
- Place orders and make payments
- View order history

### ✅ Doctor Module
- Manage patient appointments
- Conduct consultations (virtual/in-person placeholders)
- Issue digital prescriptions
- View patient medical history
- Follow up on patients

### ✅ Pharmacy Module
- Manage medicine inventory (CRUD)
- View and fulfill patient orders
- Real-time stock updates
- Generate sales and inventory reports

### ✅ EFDA Module
- Verify and approve doctors
- Verify and approve pharmacies
- Manage compliance records

### ✅ Admin Module
- Manage all users
- View system analytics
- Monitor system logs
- Perform backups

### ✅ Payment & Notifications
- Chapa payment gateway integration
- Email notifications
- In-app notifications
- Transaction history

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS protection
- Helmet security headers
- Input validation and sanitization
- Rate limiting
- SQL injection prevention (Sequelize ORM)

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend-web
npm test
```

### Mobile Tests
```bash
cd mobile
flutter test
```

## 📦 Deployment

### Backend
1. Set up MySQL database
2. Configure environment variables
3. Run migrations
4. Use PM2 for process management
5. Configure Nginx as reverse proxy

### Web Frontend
1. Build production bundle: `npm run build`
2. Serve via Nginx
3. Configure API proxy

### Mobile App
1. Build APK: `flutter build apk --release`
2. Build App Bundle: `flutter build appbundle --release`
3. Submit to app stores

## 📁 Project Structure

```
MedConnect/
├── backend/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Express middleware
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   ├── tests/           # Test files
│   ├── app.js           # Express app
│   └── server.js        # Server entry point
│
├── frontend-web/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # React Context
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── App.jsx      # Main app
│   └── package.json
│
└── mobile/
    ├── lib/
    │   ├── screens/     # UI screens
    │   ├── providers/   # State management
    │   ├── services/    # API services
    │   ├── routes/      # Navigation
    │   └── main.dart    # Entry point
    └── pubspec.yaml
```

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=medconnect_db
JWT_SECRET=your_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CHAPA_SECRET_KEY=your_chapa_key
```

### Web Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api/v1
```

## 📝 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `PUT /api/v1/auth/profile` - Update profile
- `POST /api/v1/auth/forgot-password` - Request password reset
- `POST /api/v1/auth/reset-password` - Reset password

### Patients
- `GET /api/v1/patients/doctors` - Search doctors
- `POST /api/v1/patients/appointments` - Book appointment
- `GET /api/v1/patients/appointments` - Get appointments
- `GET /api/v1/patients/prescriptions` - Get prescriptions
- `GET /api/v1/patients/pharmacies` - Search pharmacies

### Doctors
- `GET /api/v1/doctors/appointments` - Get appointments
- `POST /api/v1/doctors/prescriptions` - Issue prescription
- `GET /api/v1/doctors/patients/:id/history` - Get patient history

### Pharmacies
- `GET /api/v1/pharmacies/inventory` - Get inventory
- `POST /api/v1/pharmacies/inventory` - Add medicine
- `GET /api/v1/pharmacies/orders` - Get orders
- `GET /api/v1/pharmacies/reports/sales` - Sales report

See full API documentation in [backend/README.md](backend/README.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

ISC License

## 👥 Authors

MedConnect Development Team

## 📞 Support

For support, please contact the development team or open an issue in the repository.

---

**Note**: This is a production-ready system. Ensure all environment variables are properly configured and security measures are in place before deployment.
