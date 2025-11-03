# MedConnect Web Frontend

React.js web application for MedConnect - A Digital Solution for Connecting Patients, Doctors, and Pharmacies in Ethiopia.

## 🚀 Features

- **Authentication**: Login and registration with JWT
- **Role-based Dashboards**: 
  - Patient: Book appointments, view prescriptions, find pharmacies
  - Doctor: Manage appointments, issue prescriptions
  - Pharmacy: Manage inventory, fulfill orders
  - EFDA: Verify doctors and pharmacies
  - Admin: System analytics and user management

## 🛠️ Tech Stack

- React 18
- React Router v6
- TailwindCSS
- Axios
- Vite
- React Hot Toast

## 📦 Installation

```bash
cd frontend-web
npm install
```

## ⚙️ Configuration

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

## 🚀 Running the Application

Development mode:
```bash
npm run dev
```

The application will start on `http://localhost:3001`

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📁 Project Structure

```
frontend-web/
├── src/
│   ├── components/     # Reusable components
│   ├── context/        # React Context (Auth)
│   ├── pages/          # Page components
│   │   ├── patient/    # Patient pages
│   │   ├── doctor/     # Doctor pages
│   │   ├── pharmacy/   # Pharmacy pages
│   │   ├── efda/       # EFDA pages
│   │   └── admin/      # Admin pages
│   ├── services/       # API services
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── index.html
└── package.json
```

## 🔐 Authentication

The app uses JWT tokens stored in localStorage. Protected routes automatically redirect to login if not authenticated.

## 📱 Responsive Design

The application is fully responsive and works on desktop, tablet, and mobile devices.

