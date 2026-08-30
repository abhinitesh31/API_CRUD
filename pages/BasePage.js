/**
 * Base Page Object for API Testing
 * Contains common API methods and configurations
 */

class BasePage {
  constructor(request) {
    this.request = request;
    this.baseURL = 'https://api.eventhub.rahulshettyacademy.com';
    this.defaultHeaders = {
      'Content-Type': 'application/json'
    };
  }

  /**
   * Make a POST request
   */
  async post(endpoint, data, customHeaders = {}) {
    const headers = { ...this.defaultHeaders, ...customHeaders };
    const response = await this.request.post(
      `${this.baseURL}${endpoint}`,
      {
        headers,
        data
      }
    );
    return {
      status: response.status(),
      body: await response.json()
    };
  }

  /**
   * Make a GET request
   */
  async get(endpoint, customHeaders = {}) {
    const headers = { ...this.defaultHeaders, ...customHeaders };
    const response = await this.request.get(
      `${this.baseURL}${endpoint}`,
      { headers }
    );
    return {
      status: response.status(),
      body: await response.json()
    };
  }

  /**
   * Make a PUT request
   */
  async put(endpoint, data, customHeaders = {}) {
    const headers = { ...this.defaultHeaders, ...customHeaders };
    const response = await this.request.put(
      `${this.baseURL}${endpoint}`,
      {
        headers,
        data
      }
    );
    return {
      status: response.status(),
      body: await response.json()
    };
  }

  /**
   * Make a DELETE request
   */
  async delete(endpoint, customHeaders = {}) {
    const headers = { ...this.defaultHeaders, ...customHeaders };
    const response = await this.request.delete(
      `${this.baseURL}${endpoint}`,
      { headers }
    );
    return {
      status: response.status(),
      body: await response.json()
    };
  }

  /**
   * Log formatted response
   */
  logResponse(title, response) {
    console.log(`\n=== ${title} ===`);
    console.log(`Status: ${response.status}`);
    console.log('Response:');
    console.log(JSON.stringify(response.body, null, 2));
  }
}

module.exports = BasePage;
