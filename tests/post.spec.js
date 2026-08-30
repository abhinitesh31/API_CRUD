import {test, expect} from '@playwright/test';
import { log } from 'node:console';
import { userInfo } from 'node:os';

//Post data for creating a new post
test('should create a new post', async function ({request})
 {
    const authdata={
        "email": "abhinitesh@example.com",
  "password": "secret123"
    }
   const response = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/register", {headers: {"Content-Type": "application/json"}, data:authdata} );
   console.log(response.status());
  console.log(await response.json());
 });

 //Login with existing credential post

test('Login with existing credential post', async function ({request}) {
  const logindata = {
      "email": "abhinitesh@example.com",
      "password": "secret123"
    };
    const response = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {headers: {"Content-Type": "application/json"}, data:logindata});
    console.log(response.status());
    console.log(await response.json());
});

//Get authenticated user info using the token obtained from login

test('Get the current authenticated userInfo', async function ({request}) {
  // First, login to get the token
  const logindata = {
      "email": "abhinitesh@example.com",
      "password": "secret123"
    };
    const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {headers: {"Content-Type": "application/json"}, data:logindata});
    const loginData = await loginResponse.json();
    
    // Extract the token from the login response
    const token = loginData.token;
    
    // Use the token to get user info
    const userInfoResponse = await request.get("https://api.eventhub.rahulshettyacademy.com/api/auth/me", {headers: {"Authorization": `Bearer ${token}`}});
    console.log(userInfoResponse.status());
    console.log(await userInfoResponse.json());
});

//Get Booking from Event hub

test('Get Booking from Event hub', async function ({request}) {
  // First, login to get the token
  const logindata = {
      "email": "abhinitesh@example.com",
      "password": "secret123"
    };
    const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {headers: {"Content-Type": "application/json"}, data:logindata});
    const loginData = await loginResponse.json();
    
    // Extract the token from the login response
    const token = loginData.token;
    
    // Use the token to get events
    const GetBooking = await request.get("https://api.eventhub.rahulshettyacademy.com/api/events", {headers: {"Authorization": `Bearer ${token}`}});
    console.log("Status Code:", GetBooking.status());
    
    const responseData = await GetBooking.json();
    console.log("Response Data:");
    console.log(JSON.stringify(responseData, null, 2));
    
    // Print individual event details
    if (responseData.success && responseData.data) {
      console.log("\n--- Events List ---");
      responseData.data.forEach((event, index) => {
        console.log(`\nEvent ${index + 1}:`);
        console.log(`  ID: ${event.id}`);
        console.log(`  Title: ${event.title}`);
        console.log(`  Category: ${event.category}`);
        console.log(`  City: ${event.city}`);
        console.log(`  Price: ${event.price}`);
        console.log(`  Available Seats: ${event.availableSeats}`);
        console.log(`  Date: ${event.eventDate}`);
      });
    }
});

//Create Event and then Update Event price
test('Create Event and Update price to 100', async function ({request}) {
  // First, login to get the token
  const loginData = {
    "email": "abhinitesh@example.com",
    "password": "secret123"
  };
  
  const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
    headers: {"Content-Type": "application/json"},
    data: loginData
  });
  
  const loginDataResponse = await loginResponse.json();
  const token = loginDataResponse.token;
  
  console.log("\n=== Step 1: Login ===");
  console.log(`Status: ${loginResponse.status()}`);
  console.log(`✓ Token obtained successfully`);
  
  // Step 2: Create a new event
  console.log("\n=== Step 2: Create New Event ===");
  
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 30);
  const futureDateISO = futureDate.toISOString();
  
  const createEventData = {
    "title": "Test Event for Update",
    "category": "Conference",
    "venue": "Test Venue",
    "city": "TestCity",
    "eventDate": futureDateISO,
    "price": 1500,  // Initial price
    "totalSeats": 100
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
  console.log(`Status: ${createResponse.status()}`);
  
  if (!createResponseData.success) {
    console.log(`✗ Failed to create event: ${createResponseData.error}`);
    return;
  }
  
  const newEventId = createResponseData.data.id;
  console.log(`✓ Event created successfully!`);
  console.log(`  Event ID: ${newEventId}`);
  console.log(`  Title: ${createResponseData.data.title}`);
  console.log(`  Initial Price: ${createResponseData.data.price}`);
  
  // Step 3: Update the event price from 1500 to 100
  console.log("\n=== Step 3: Update Event Price ===");
  
  const updateData = {
    "title": createEventData.title,
    "category": createEventData.category,
    "venue": createEventData.venue,
    "city": createEventData.city,
    "eventDate": futureDateISO,
    "price": 100,  // NEW PRICE (from 1500 to 100)
    "totalSeats": createEventData.totalSeats
  };
  
  const updateResponse = await request.put(
    `https://api.eventhub.rahulshettyacademy.com/api/events/${newEventId}`,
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
    console.log(`✓ Price updated successfully!`);
    console.log(`  Event ID: ${newEventId}`);
    console.log(`  Title: ${updateResponseData.data.title}`);
    console.log(`  Old Price: 1500`);
    console.log(`  New Price: ${updateResponseData.data.price}`);
  } else {
    console.log(`✗ Update failed: ${updateResponseData.error}`);
    if (updateResponseData.details) {
      updateResponseData.details.forEach(detail => {
        console.log(`  - ${detail.field}: ${detail.message}`);
      });
    }
  }
  
  // Step 4: VERIFY the price was actually updated in the database
  console.log("\n=== Step 4: Verify Price Update ===");
  
  const verifyResponse = await request.get(
    `https://api.eventhub.rahulshettyacademy.com/api/events/${newEventId}`,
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
    console.log(`✓ Event fetched from database`);
    console.log(`  Event ID: ${newEventId}`);
    console.log(`  Title: ${verifyData.data.title}`);
    console.log(`  Current Price in Database: ${finalPrice}`);
    
    if (finalPrice == 100) {
      console.log(`\n✅ VERIFICATION PASSED: Price was successfully updated to 100!`);
    } else {
      console.log(`\n❌ VERIFICATION FAILED: Price is ${finalPrice}, expected 100`);
    }
  } else {
    console.log(`✗ Failed to verify: ${verifyData.error}`);
  }
});

//DElete the event after test to clean up
test('Delete the event after test to clean up', async function ({request}) {
  // Step 1: Login to get the token
  const loginData = {
    "email": "abhinitesh@example.com",
    "password": "secret123"
  };
  
  const loginResponse = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", {
    headers: {
      "Content-Type": "application/json"
    },
    data: loginData
  });
  
  const loginResponseData = await loginResponse.json();
  const token = loginResponseData.token;
  console.log("\n=== Delete Event Test ===");
  console.log("Step 1: Login successful ✓");
  
  // Step 2: Create event to delete
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 30);
  const futureDateISO = futureDate.toISOString();
  
  const createEventData = {
    "title": "Event to be Deleted",
    "category": "Workshop",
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
  const eventIdToDelete = createResponseData.data.id;
  console.log(`Step 2: Event created with ID: ${eventIdToDelete} ✓`);
  
  // Step 3: Delete the event using correct endpoint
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
  console.log(`\nStep 3: Delete Operation`);
  console.log(`Status: ${deleteResponse.status()}`);
  
  if (deleteResponse.status() === 200) {
    console.log(`✅ Event is successfully deleted!`);
    console.log(`  Event ID: ${eventIdToDelete}`);
    console.log(`  Title: ${createEventData.title}`);
    console.log(`  Message: Event has been removed from the database`);
  } else {
    console.log(`❌ Failed to delete event`);
    console.log(`  Response:`, deleteResponseData);
  }
});