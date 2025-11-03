/**
 * API Service
 * HTTP client for backend API communication
 */

import 'package:dio/dio.dart';
import 'package:shared_preferences/shared_preferences.dart';

class ApiService {
  late Dio _dio;
  static const String baseUrl = 'http://localhost:3000/api/v1';
  
  ApiService() {
    _dio = Dio(
      BaseOptions(
        baseUrl: baseUrl,
        connectTimeout: const Duration(seconds: 30),
        receiveTimeout: const Duration(seconds: 30),
        headers: {
          'Content-Type': 'application/json',
        },
      ),
    );

    // Add interceptors
    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) async {
          final prefs = await SharedPreferences.getInstance();
          final token = prefs.getString('token');
          if (token != null) {
            options.headers['Authorization'] = 'Bearer $token';
          }
          return handler.next(options);
        },
        onError: (error, handler) {
          if (error.response?.statusCode == 401) {
            // Handle unauthorized - clear token and navigate to login
            SharedPreferences.getInstance().then((prefs) {
              prefs.remove('token');
              prefs.remove('user');
            });
          }
          return handler.next(error);
        },
      ),
    );
  }

  // Auth endpoints
  Future<Response> login(String email, String password) async {
    return await _dio.post('/auth/login', data: {
      'email': email,
      'password': password,
    });
  }

  Future<Response> register(Map<String, dynamic> data) async {
    return await _dio.post('/auth/register', data: data);
  }

  Future<Response> getProfile() async {
    return await _dio.get('/auth/me');
  }

  // Patient endpoints
  Future<Response> searchDoctors({String? name, String? specialty}) async {
    return await _dio.get('/patients/doctors', queryParameters: {
      if (name != null) 'name': name,
      if (specialty != null) 'specialty': specialty,
    });
  }

  Future<Response> bookAppointment(Map<String, dynamic> data) async {
    return await _dio.post('/patients/appointments', data: data);
  }

  Future<Response> getAppointments() async {
    return await _dio.get('/patients/appointments');
  }

  Future<Response> getPrescriptions() async {
    return await _dio.get('/patients/prescriptions');
  }

  Future<Response> searchPharmacies({String? name}) async {
    return await _dio.get('/patients/pharmacies', queryParameters: {
      if (name != null) 'name': name,
    });
  }

  // Doctor endpoints
  Future<Response> getDoctorAppointments() async {
    return await _dio.get('/doctors/appointments');
  }

  Future<Response> issuePrescription(Map<String, dynamic> data) async {
    return await _dio.post('/doctors/prescriptions', data: data);
  }

  // Pharmacy endpoints
  Future<Response> getInventory() async {
    return await _dio.get('/pharmacies/inventory');
  }

  Future<Response> getOrders() async {
    return await _dio.get('/pharmacies/orders');
  }
}

