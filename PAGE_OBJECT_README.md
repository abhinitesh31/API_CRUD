# EventsHub API Testing - Page Object Model Architecture

## 📁 Project Structure

```
API testing/
├── pages/
│   ├── BasePage.js          # Base class for all page objects
│   ├── AuthPage.js          # Authentication API endpoints
│   └── EventsPage.js        # Events API endpoints
│
├── tests/
│   ├── auth/
│   │   └── auth.spec.js     # Authentication tests
│   ├── events/
│   │   └── events.spec.js   # Events tests
│   └── README.md
│
├── runner/
│   ├── TestRunner.js        # Main test runner class
│   └── runTests.js          # Example runner script
│
├── playwright.config.js     # Playwright configuration
└── package.json
```

## 🏗️ Architecture Overview

### Page Object Model (POM)

The project implements the Page Object Model pattern which:
- **Separates concerns**: Test logic from page/API interaction
- **Improves maintainability**: Changes in API endpoints only need to be made in one place
- **Enhances reusability**: Page objects can be used across multiple tests
- **Makes tests readable**: Tests focus on what's being tested, not how

### Components

#### 1. **BasePage.js**
Base class providing common HTTP methods:
- `post()` - Make POST requests
- `get()` - Make GET requests
- `put()` - Make PUT requests
- `delete()` - Make DELETE requests
- `logResponse()` - Format and print responses

```javascript
const BasePage = require('./pages/BasePage');
const page = new BasePage(request);
const response = await page.get('/api/endpoint');
```

#### 2. **AuthPage.js**
Handles authentication operations:
- `register(email, password)` - Register new user
- `login(email, password)` - Login and store token
- `getCurrentUser()` - Get authenticated user info
- `getToken()` - Retrieve stored token
- `setToken(token)` - Manually set token
- `logout()` - Clear token

```javascript
const AuthPage = require('./pages/AuthPage');
const authPage = new AuthPage(request);
await authPage.login('user@example.com', 'password');
const token = authPage.getToken();
```

#### 3. **EventsPage.js**
Handles event-related operations:
- `getAllEvents(token, filters)` - Get all events with optional filters
- `getEventsByCategory(token, category)` - Filter by category
- `getEventsByCity(token, city)` - Filter by city
- `searchEvents(token, keyword)` - Search events
- `getEventsPaginated(token, page, limit)` - Paginated results
- `getEventById(token, eventId)` - Get single event
- `printEventsList(response)` - Format and print events

```javascript
const EventsPage = require('./pages/EventsPage');
const eventsPage = new EventsPage(request);
const response = await eventsPage.getAllEvents(token);
eventsPage.printEventsList(response);
```

#### 4. **TestRunner.js**
Master test orchestrator with methods:
- `runAllTests()` - Run entire test suite
- `runTestSuite(name)` - Run specific suite (auth, events)
- `runTestFile(path)` - Run single test file
- `runTestByPattern(pattern)` - Run tests matching pattern
- `runTestsUI()` - Interactive UI mode
- `runTestsDebug(file)` - Debug mode
- `setProject(name)` - Change browser (chromium, firefox, webkit)
- `showReport()` - Display HTML test report
- `listTests()` - List all available tests

## 🚀 Usage Examples

### Run via Test Runner

```bash
# Navigate to runner directory
cd runner

# Run all tests
node runTests.js

# Or use it programmatically:
const TestRunner = require('./TestRunner');
const runner = new TestRunner();

// Run all tests
await runner.runAllTests();

// Run specific suite
await runner.runAuthTests();
await runner.runEventsTests();

// Run tests in UI mode
await runner.runTestsUI();

// Run specific test pattern
await runner.runTestByPattern('should login');

// Show report
runner.showReport();
```

### Run via Playwright CLI

```bash
# Run all tests
npx playwright test

# Run specific suite
npx playwright test tests/auth/

# Run specific file
npx playwright test tests/events/events.spec.js

# Run with pattern
npx playwright test -g "should get all events"

# Run in UI mode
npx playwright test --ui

# Run in debug mode
npx playwright test --debug

# Show report
npx playwright show-report
```

## ✅ Test Structure

### Auth Tests (tests/auth/auth.spec.js)
- ✓ Register a new user
- ✓ Login with existing credentials
- ✓ Get current authenticated user info

### Events Tests (tests/events/events.spec.js)
- ✓ Get all events
- ✓ Get events with pagination
- ✓ Get events by category
- ✓ Get events by city
- ✓ Search events by keyword

## 🔐 Authentication Flow

1. Test runs and creates AuthPage instance
2. `beforeEach` hook logs in the user
3. Token is automatically stored in AuthPage
4. EventsPage uses token for authenticated requests
5. All API calls include Authorization header

```javascript
// Automatic in beforeEach
const authPage = new AuthPage(request);
await authPage.login('user@example.com', 'password');
const token = authPage.getToken(); // Available for use
```

## 📊 Test Output

Tests provide formatted console output:

```
=== Login User ===
Status: 200
Response: { success: true, token: "jwt...", user: {...} }
✓ Token stored successfully

=== Events List ===
Event 1:
  ID: 3
  Title: Dilli Diwali Mela
  Category: Festival
  City: Delhi
  Price: ₹300
  Available Seats: 8
  Date: 10/20/2026

--- Pagination ---
Total: 3
Page: 1
Total Pages: 1
```

## 🛠️ Extending the Project

### Add New Page Object

```javascript
// pages/BookingPage.js
const BasePage = require('./BasePage');

class BookingPage extends BasePage {
  async createBooking(token, eventId, quantity) {
    const data = { eventId, quantity };
    return this.post('/api/bookings', data, {
      'Authorization': `Bearer ${token}`
    });
  }
}

module.exports = BookingPage;
```

### Add New Test Suite

```javascript
// tests/bookings/bookings.spec.js
import { test, expect } from '@playwright/test';
import BookingPage from '../../pages/BookingPage';
import AuthPage from '../../pages/AuthPage';

test.describe('Bookings Tests', () => {
  // Your tests here
});
```

## 🎯 Best Practices

1. **Single Responsibility**: Each page object handles one feature area
2. **Reusable Methods**: Create helper methods in page objects
3. **Meaningful Names**: Use clear, descriptive method names
4. **Error Handling**: Validate responses before proceeding
5. **Logging**: Print responses for debugging
6. **Token Management**: Centralize token handling in AuthPage
7. **Test Data**: Use consistent test data (constants)

## 📝 Configuration

Playwright configuration in `playwright.config.js`:
- Timeout: 30 seconds
- Retries: 0 (for CI/CD, set to 2)
- Parallel: 4 workers
- Reporters: HTML, JSON, List
- Base URL: Can be set globally

## 🐛 Debugging

```bash
# Debug specific test
npx playwright test tests/auth/auth.spec.js --debug

# Run in headed mode (see browser)
npx playwright test --headed

# Run with trace
npx playwright test --trace on

# View trace
npx playwright show-trace trace.zip
```

## 📈 Next Steps

1. Add more page objects for different API endpoints
2. Create fixtures for test data
3. Implement API response validators
4. Add performance testing
5. Set up CI/CD pipeline
6. Add database assertions
7. Implement custom reporters

---

**Created**: 2026-08-30
**Framework**: Playwright Test
**Pattern**: Page Object Model
**Language**: JavaScript
