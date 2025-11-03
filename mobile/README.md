# MedConnect Mobile App

Flutter mobile application for MedConnect - A Digital Solution for Connecting Patients, Doctors, and Pharmacies in Ethiopia.

## 🚀 Features

- **Authentication**: Login and registration
- **Patient Features**: 
  - Find doctors
  - View appointments
  - View prescriptions
  - Find pharmacies (placeholder)
- **Role-based Navigation**: Different dashboards for patients, doctors, and pharmacies
- **Push Notifications**: Firebase Cloud Messaging support (configured but optional)

## 🛠️ Tech Stack

- Flutter 3.0+
- Provider (State Management)
- Dio (HTTP Client)
- GoRouter (Navigation)
- SharedPreferences (Local Storage)
- Firebase (Notifications - optional)

## 📦 Installation

1. **Prerequisites**:
   - Flutter SDK (3.0 or higher)
   - Dart SDK
   - Android Studio / Xcode (for mobile development)

2. **Install dependencies**:
```bash
cd mobile
flutter pub get
```

3. **Configure API endpoint**:
   - Update `lib/services/api_service.dart` with your backend URL
   - Default: `http://localhost:3000/api/v1`
   - For Android emulator, use `http://10.0.2.2:3000/api/v1`
   - For physical device, use your computer's IP address

4. **Run the app**:
```bash
flutter run
```

## 🔧 Configuration

### Firebase (Optional - for push notifications)

1. Create a Firebase project
2. Add Android/iOS apps to Firebase
3. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
4. Place them in `android/app/` and `ios/Runner/` respectively
5. Uncomment Firebase initialization in `main.dart`

### API Configuration

Edit `lib/services/api_service.dart`:

```dart
static const String baseUrl = 'YOUR_API_URL';
```

## 📱 Building for Production

### Android APK:
```bash
flutter build apk --release
```

### Android App Bundle (for Play Store):
```bash
flutter build appbundle --release
```

### iOS (requires macOS):
```bash
flutter build ios --release
```

## 📁 Project Structure

```
mobile/
├── lib/
│   ├── main.dart              # App entry point
│   ├── routes/                # Navigation routes
│   ├── screens/               # UI screens
│   │   ├── auth/             # Authentication screens
│   │   ├── patient/          # Patient screens
│   │   ├── doctor/           # Doctor screens
│   │   └── pharmacy/         # Pharmacy screens
│   ├── providers/            # State management
│   ├── services/             # API services
│   └── theme/                # App theme
├── pubspec.yaml
└── README.md
```

## 🧪 Testing

Run tests:
```bash
flutter test
```

## 📝 Notes

- The app uses Provider for state management
- API authentication tokens are stored in SharedPreferences
- Video/audio consultation features are placeholders
- Maps integration for pharmacy locator is prepared but not implemented

## 🔐 Security

- API tokens are securely stored in SharedPreferences
- HTTPS should be used in production
- Implement certificate pinning for production builds

