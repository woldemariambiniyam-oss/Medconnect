/**
 * App Router
 * Navigation routing configuration
 */

import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../screens/auth/login_screen.dart';
import '../screens/auth/register_screen.dart';
import '../screens/patient/patient_home_screen.dart';
import '../screens/patient/appointments_screen.dart';
import '../screens/patient/prescriptions_screen.dart';
import '../screens/patient/find_doctors_screen.dart';
import '../screens/doctor/doctor_home_screen.dart';
import '../screens/pharmacy/pharmacy_home_screen.dart';

class AppRouter {
  static final GoRouter router = GoRouter(
    initialLocation: '/login',
    redirect: (context, state) {
      final authProvider = Provider.of<AuthProvider>(context, listen: false);
      final isLoggedIn = authProvider.isAuthenticated;
      final isAuthRoute = state.matchedLocation == '/login' || 
                         state.matchedLocation == '/register';

      if (!isLoggedIn && !isAuthRoute) {
        return '/login';
      }
      
      if (isLoggedIn && isAuthRoute) {
        // Redirect based on user role
        final user = authProvider.user;
        if (user != null) {
          switch (user['role']) {
            case 'patient':
              return '/patient/home';
            case 'doctor':
              return '/doctor/home';
            case 'pharmacy':
              return '/pharmacy/home';
            default:
              return '/login';
          }
        }
      }
      
      return null;
    },
    routes: [
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterScreen(),
      ),
      GoRoute(
        path: '/patient/home',
        builder: (context, state) => const PatientHomeScreen(),
      ),
      GoRoute(
        path: '/patient/appointments',
        builder: (context, state) => const AppointmentsScreen(),
      ),
      GoRoute(
        path: '/patient/prescriptions',
        builder: (context, state) => const PrescriptionsScreen(),
      ),
      GoRoute(
        path: '/patient/doctors',
        builder: (context, state) => const FindDoctorsScreen(),
      ),
      GoRoute(
        path: '/doctor/home',
        builder: (context, state) => const DoctorHomeScreen(),
      ),
      GoRoute(
        path: '/pharmacy/home',
        builder: (context, state) => const PharmacyHomeScreen(),
      ),
    ],
  );
}

