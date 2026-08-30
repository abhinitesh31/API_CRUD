/**
 * Test Collection Configuration
 * Defines test suites and their execution order
 */

const testCollections = {
  // Collection 1: Basic Operations (Create, Update, Delete)
  operations: {
    name: "Event Operations Collection",
    description: "Complete event lifecycle: Create → Update → Delete",
    tests: [
      {
        name: "Create Event Test",
        file: "tests/operations/create.spec.js",
        pattern: "should create a new event"
      },
      {
        name: "Update Event Test",
        file: "tests/operations/update.spec.js",
        pattern: "should update event price"
      },
      {
        name: "Delete Event Test",
        file: "tests/operations/delete.spec.js",
        pattern: "should delete an event"
      }
    ]
  },

  // Collection 2: Authentication Tests
  authentication: {
    name: "Authentication Collection",
    description: "All authentication-related tests",
    tests: [
      {
        name: "Auth Tests",
        file: "tests/auth/auth.spec.js",
        pattern: null
      }
    ]
  },

  // Collection 3: Events Retrieval Tests
  events: {
    name: "Events Retrieval Collection",
    description: "All event retrieval and filtering tests",
    tests: [
      {
        name: "Events Tests",
        file: "tests/events/events.spec.js",
        pattern: null
      }
    ]
  },

  // Collection 4: All Tests
  all: {
    name: "Complete Test Suite",
    description: "Run all tests: Auth → Events → Operations",
    tests: [
      {
        name: "Auth Tests",
        file: "tests/auth/auth.spec.js",
        pattern: null
      },
      {
        name: "Events Tests",
        file: "tests/events/events.spec.js",
        pattern: null
      },
      {
        name: "Create Event Test",
        file: "tests/operations/create.spec.js",
        pattern: "should create a new event"
      },
      {
        name: "Update Event Test",
        file: "tests/operations/update.spec.js",
        pattern: "should update event price"
      },
      {
        name: "Delete Event Test",
        file: "tests/operations/delete.spec.js",
        pattern: "should delete an event"
      }
    ]
  }
};

module.exports = testCollections;
