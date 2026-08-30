/**
 * Events Page Object
 * Handles all event-related API calls
 */

const BasePage = require('./BasePage');

class EventsPage extends BasePage {
  constructor(request) {
    super(request);
  }

  /**
   * Get all events with optional filters
   */
  async getAllEvents(token, filters = {}) {
    const headers = {
      'Authorization': `Bearer ${token}`
    };
    
    // Build query string from filters
    let query = '';
    if (Object.keys(filters).length > 0) {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        params.append(key, value);
      });
      query = `?${params.toString()}`;
    }
    
    const response = await this.get(`/api/events${query}`, headers);
    return response;
  }

  /**
   * Get events by category
   */
  async getEventsByCategory(token, category) {
    return this.getAllEvents(token, { category });
  }

  /**
   * Get events by city
   */
  async getEventsByCity(token, city) {
    return this.getAllEvents(token, { city });
  }

  /**
   * Search events by keyword
   */
  async searchEvents(token, searchTerm) {
    return this.getAllEvents(token, { search: searchTerm });
  }

  /**
   * Get events with pagination
   */
  async getEventsPaginated(token, page = 1, limit = 10) {
    return this.getAllEvents(token, { page, limit });
  }

  /**
   * Get single event by ID
   */
  async getEventById(token, eventId) {
    const headers = {
      'Authorization': `Bearer ${token}`
    };
    
    const response = await this.get(`/api/events/${eventId}`, headers);
    this.logResponse(`Get Event (ID: ${eventId})`, response);
    return response;
  }

  /**
   * Print events list in formatted way
   */
  printEventsList(response) {
    if (response.status === 200 && response.body.success && response.body.data) {
      console.log('\n=== Events List ===');
      response.body.data.forEach((event, index) => {
        console.log(`\nEvent ${index + 1}:`);
        console.log(`  ID: ${event.id}`);
        console.log(`  Title: ${event.title}`);
        console.log(`  Category: ${event.category}`);
        console.log(`  City: ${event.city}`);
        console.log(`  Price: ₹${event.price}`);
        console.log(`  Available Seats: ${event.availableSeats}`);
        console.log(`  Date: ${new Date(event.eventDate).toLocaleDateString()}`);
      });
      
      if (response.body.pagination) {
        console.log(`\n--- Pagination ---`);
        console.log(`Total: ${response.body.pagination.total}`);
        console.log(`Page: ${response.body.pagination.page}`);
        console.log(`Total Pages: ${response.body.pagination.totalPages}`);
      }
    }
  }
}

module.exports = EventsPage;
