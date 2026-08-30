import { test } from '@playwright/test';

/**
 * Update Event Test Suite
 * Tests for updating event prices and details
 */

test.describe('Update Event Tests', () => {
  let token;
  let eventIdToUpdate;
  let originalPrice;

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

  test('should update event price from 1500 to 100', async ({ request }) => {
    console.log("\n=== Update Event Price Test ===");

    // Step 1: Create an event to update
    console.log("Step 1: Creating event for update...");
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    const futureDateISO = futureDate.toISOString();

    const createEventData = {
      "title": "Event to Update Price",
      "category": "Workshop",
      "venue": "Update Test Venue",
      "city": "TestCity",
      "eventDate": futureDateISO,
      "price": 1500,
      "totalSeats": 50
    };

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
    if (!createResponseData.success) {
      throw new Error(`Failed to create event: ${createResponseData.error}`);
    }

    eventIdToUpdate = createResponseData.data.id;
    originalPrice = createResponseData.data.price;
    console.log(`   Created event ID: ${eventIdToUpdate}, Original Price: ${originalPrice}`);

    // Step 2: Update the event price
    console.log("\nStep 2: Updating event price...");
    const updateData = {
      "title": createEventData.title,
      "category": createEventData.category,
      "venue": createEventData.venue,
      "city": createEventData.city,
      "eventDate": futureDateISO,
      "price": 100,
      "totalSeats": createEventData.totalSeats
    };

    const updateResponse = await request.put(
      `https://api.eventhub.rahulshettyacademy.com/api/events/${eventIdToUpdate}`,
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        data: updateData
      }
    );

    const updateResponseData = await updateResponse.json();
    console.log(`Status: ${updateResponse.status()}`);

    if (updateResponseData.success) {
      console.log(`✅ Price updated successfully!`);
      console.log(`   Event ID: ${eventIdToUpdate}`);
      console.log(`   Old Price: ${originalPrice}`);
      console.log(`   New Price: ${updateResponseData.data.price}`);
    } else {
      throw new Error(`Update failed: ${updateResponseData.error}`);
    }

    // Step 3: Verify price update
    console.log("\nStep 3: Verifying price update...");
    const verifyResponse = await request.get(
      `https://api.eventhub.rahulshettyacademy.com/api/events/${eventIdToUpdate}`,
      {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      }
    );

    const verifyData = await verifyResponse.json();
    console.log(`Status: ${verifyResponse.status()}`);

    if (verifyData.success) {
      const finalPrice = verifyData.data.price;
      console.log(`   Current Price in Database: ${finalPrice}`);

      if (finalPrice == 100) {
        console.log(`✅ VERIFICATION PASSED: Price successfully updated to 100!`);
      } else {
        throw new Error(`Price verification failed: Expected 100, got ${finalPrice}`);
      }
    } else {
      throw new Error(`Failed to verify: ${verifyData.error}`);
    }

    // Save event ID for next tests
    process.env.UPDATED_EVENT_ID = eventIdToUpdate;
  });
});
