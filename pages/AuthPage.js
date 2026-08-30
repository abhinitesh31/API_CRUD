/**
 * Auth Page Object
 * Handles all authentication-related API calls
 */

const BasePage = require('./BasePage');

class AuthPage extends BasePage {
  constructor(request) {
    super(request);
    this.token = null;
  }

  /**
   * Register a new user
   */
  async register(email, password) {
    const data = {
      email,
      password
    };
    const response = await this.post('/api/auth/register', data);
    this.logResponse('Register User', response);
    return response;
  }

  /**
   * Login user and store token
   */
  async login(email, password) {
    const data = {
      email,
      password
    };
    const response = await this.post('/api/auth/login', data);
    this.logResponse('Login User', response);
    
    // Store token if login successful
    if (response.body.success && response.body.token) {
      this.token = response.body.token;
      console.log('✓ Token stored successfully');
    }
    
    return response;
  }

  /**
   * Get current authenticated user info
   */
  async getCurrentUser() {
    if (!this.token) {
      throw new Error('No token found. Please login first.');
    }
    
    const headers = {
      'Authorization': `Bearer ${this.token}`
    };
    
    const response = await this.get('/api/auth/me', headers);
    this.logResponse('Get Current User Info', response);
    return response;
  }

  /**
   * Get stored token
   */
  getToken() {
    return this.token;
  }

  /**
   * Set token manually (useful for session restoration)
   */
  setToken(token) {
    this.token = token;
  }

  /**
   * Clear token on logout
   */
  logout() {
    this.token = null;
    console.log('✓ Token cleared - Logged out');
  }
}

module.exports = AuthPage;
