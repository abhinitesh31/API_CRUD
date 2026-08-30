import { test } from '@playwright/test';

/**
 * Delete Event Test Suite
 * Tests for deleting events from the EventHub API
 */

test.describe('Delete Event Tests', () => {
  let token;
  let eventIdToDelete;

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

  test('should delete an event successfully', async ({ request }) => {
    console.log("\n=== Delete Event Test ===");

    // Step 1: Create event to delete
    console.log("Step 1: Creating event for deletion...");
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    const futureDateISO = futureDate.toISOString();

    const createEventData = {
      "title": "Event to be Deleted",
      "category": "Meetup",
      "venue": "Delete Test Venue",
      "city": "TestCity",
      "eventDate": futureDateISO,
      "price": 500,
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

    eventIdToDelete = createResponseData.data.id;
    console.log(`   Event created with ID: ${eventIdToDelete} ✓`);

    // Step 2: Delete the event
    console.log("\nStep 2: Deleting event...");
    const deleteResponse = await request.delete(
      `https://api.eventhub.rahulshettyacademy.com/api/events/${eventIdToDelete}`,
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      }
    );

    const deleteResponseData = await deleteResponse.json();
    console.log(`Status: ${deleteResponse.status()}`);

    if (deleteResponse.status() === 200) {
      console.log(`✅ Event is successfully deleted!`);
      console.log(`   Event ID: ${eventIdToDelete}`);
      console.log(`   Title: ${createEventData.title}`);
      console.log(`   Message: Event has been removed from the database`);
    } else {
      throw new Error(`Failed to delete event: ${deleteResponseData.error}`);
    }

    // Step 3: Verify deletion (event should not be found)
    console.log("\nStep 3: Verifying deletion...");
    const verifyResponse = await request.get(
      `https://api.eventhub.rahulshettyacademy.com/api/events/${eventIdToDelete}`,
      {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      }
    );

    console.log(`Status: ${verifyResponse.status()}`);

    if (verifyResponse.status() === 404) {
      console.log(`✅ VERIFICATION PASSED: Event successfully removed from database!`);
    } else {
      console.log(`⚠️  Event still exists in database (Status: ${verifyResponse.status()})`);
    }
  });
});
