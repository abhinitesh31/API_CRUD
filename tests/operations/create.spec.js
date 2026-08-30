import { test } from '@playwright/test';

/**
 * Create Event Test Suite
 * Tests for creating new events in the EventHub API
 */

test.describe('Create Event Tests', () => {
  let token;
  let createdEventId;

  test.beforeEach(async ({ request }) => {
    // Login and get token
    const loginData = {
      "email": "abhinitesh@example.com",
      "password": "secret123"
    };

    const loginResponse = await request.post(
      "https://api.eventhub.rahulshettyacademy.com/api/auth/login",
      {
        headers: { "Content-Type": "application/json" },
        data: loginData
      }
    );

    const loginDataResponse = await loginResponse.json();
    token = loginDataResponse.token;
  });

  test('should create a new event with price 1500', async ({ request }) => {
    console.log("\n=== Create Event Test ===");

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    const futureDateISO = futureDate.toISOString();

    const createEventData = {
      "title": "Test Event for Operations",
      "category": "Conference",
      "venue": "Test Venue",
      "city": "TestCity",
      "eventDate": futureDateISO,
      "price": 1500,
      "totalSeats": 100
    };

    console.log("Step 1: Creating new event...");
    const createResponse = await request.post(
      `https://api.eventhub.rahulshettyacademy.com/api/events`,
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        data: createEventData
      }
    );

    const createResponseData = await createResponse.json();
    console.log(`Status: ${createResponse.status()}`);

    if (!createResponseData.success) {
      console.log(`✗ Failed to create event: ${createResponseData.error}`);
      throw new Error(`Failed to create event: ${createResponseData.error}`);
    }

    createdEventId = createResponseData.data.id;
    console.log(`✅ Event created successfully!`);
    console.log(`   Event ID: ${createdEventId}`);
    console.log(`   Title: ${createResponseData.data.title}`);
    console.log(`   Price: ${createResponseData.data.price}`);
    console.log(`   Category: ${createResponseData.data.category}`);

    // Save event ID for next tests
    process.env.CREATED_EVENT_ID = createdEventId;
  });
});
