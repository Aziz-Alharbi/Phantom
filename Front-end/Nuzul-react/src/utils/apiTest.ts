import api from '../api/client';

/**
 * Quick test endpoints to verify backend connection
 * Use this to debug API connectivity issues
 */

export const testApiConnection = async () => {
  try {
    console.log('Testing API connection...');
    
    // Test 1: Simple GET request (if backend has a health check)
    try {
      const response = await api.get('/health');
      console.log('✅ Health check passed:', response.data);
    } catch (err) {
      console.warn('⚠️ Health check not available (expected)');
    }

    // Test 2: List bookings (without token - may fail with 401)
    try {
      const response = await api.get('/bookings');
      console.log('✅ Bookings endpoint available:', response.data);
    } catch (err: any) {
      if (err.response?.status === 401) {
        console.log('✅ Bookings endpoint exists (requires authentication)');
      } else {
        console.error('❌ Bookings endpoint error:', err.message);
      }
    }

    // Test 3: Test auth endpoint
    try {
      const response = await api.post('/auth/login', {
        email: 'test@example.com',
        password: 'test123'
      });
      console.log('✅ Auth endpoint available:', response.data);
    } catch (err: any) {
      if (err.response?.status === 401) {
        console.log('✅ Auth endpoint exists (invalid credentials as expected)');
      } else {
        console.error('❌ Auth endpoint error:', err.message);
      }
    }

    console.log('✅ API connection test completed');
  } catch (err) {
    console.error('❌ API connection test failed:', err);
  }
};

// Log current API configuration
export const logApiConfig = () => {
  console.log('API Configuration:');
  console.log('  Base URL:', import.meta.env.VITE_API_URL || 'http://localhost:3000');
  console.log('  API URL:', `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api`);
  console.log('  Token:', localStorage.getItem('token') ? 'Set' : 'Not set');
};
