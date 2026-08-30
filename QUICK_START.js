#!/usr/bin/env node

/**
 * Quick Start Guide for Test Collections
 * 
 * This file shows common commands to run test collections
 */

console.log(`
╔════════════════════════════════════════════════════════════════════════════╗
║                      TEST COLLECTION QUICK START                           ║
╚════════════════════════════════════════════════════════════════════════════╝

📦 Available Collections:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1️⃣  OPERATIONS COLLECTION (Recommended for Getting Started)
   Creates, Updates, and Deletes events
   
   Command: node testCollectionRunner.js operations
   
   ✅ This is the main collection you requested!
   ✅ All 3 tests should pass
   

2️⃣  AUTHENTICATION COLLECTION
   Tests user login and registration
   
   Command: node testCollectionRunner.js authentication
   

3️⃣  EVENTS RETRIEVAL COLLECTION
   Tests event listing and filtering
   
   Command: node testCollectionRunner.js events
   

4️⃣  COMPLETE SUITE (All Tests)
   Runs everything: Auth → Events → Operations
   
   Command: node testCollectionRunner.js all
   

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🖥️  Browser Support:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Run tests on different browsers:

✓ chromium (default)
  node testCollectionRunner.js operations chromium

✓ firefox
  node testCollectionRunner.js operations firefox
  
✓ webkit
  node testCollectionRunner.js operations webkit
  
✓ msedge
  node testCollectionRunner.js operations msedge


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 Examples:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# Run operations collection on Chrome
$ node testCollectionRunner.js operations chromium

# Run all tests on Chrome
$ node testCollectionRunner.js all chromium

# Run authentication tests on Firefox
$ node testCollectionRunner.js authentication firefox

# Show help and available collections
$ node testCollectionRunner.js --help


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📂 Test File Organization:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

tests/
├── auth/
│   └── auth.spec.js              (Authentication tests)
│
├── events/  
│   └── events.spec.js            (Event retrieval tests)
│
└── operations/                    ⭐ NEW COLLECTION
    ├── create.spec.js            (Create event tests)
    ├── update.spec.js            (Update price tests)
    └── delete.spec.js            (Delete event tests)

testCollections.js                (Test configuration)
testCollectionRunner.js           (Runner script)
TEST_COLLECTIONS_README.md        (Full documentation)


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 Workflow:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each test in the operations collection:

1. CREATE TEST
   └─ Creates a new event with price 1500
   └─ Verifies event creation
   └─ ✅ Status: 201

2. UPDATE TEST  
   └─ Creates an event
   └─ Updates price from 1500 → 100
   └─ Verifies update in database
   └─ ✅ Status: 200 with verification

3. DELETE TEST
   └─ Creates an event
   └─ Deletes the event
   └─ Verifies deletion (404 response)
   └─ ✅ Status: 200 + verified removal


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 Expected Output:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When you run: node testCollectionRunner.js operations

You should see:

================================================================================
🚀 Running Collection: Event Operations Collection
================================================================================

✅ PASSED: Create Event Test
✅ PASSED: Update Event Test  
✅ PASSED: Delete Event Test

================================================================================
📊 TEST COLLECTION SUMMARY
================================================================================
Total Suites: 3
✅ Passed:    3
❌ Failed:    0
================================================================================

🎉 ALL TESTS PASSED! 🎉


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💡 Tips:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✓ Add new tests to collections by editing testCollections.js
✓ Each test is independent - no dependencies between tests
✓ Check TEST_COLLECTIONS_README.md for advanced usage
✓ Tests run sequentially in the order defined
✓ Full HTML reports available via: npx playwright show-report


╔════════════════════════════════════════════════════════════════════════════╗
║  🚀 Ready to start? Run this command:                                      ║
║                                                                             ║
║     node testCollectionRunner.js operations                                ║
║                                                                             ║
╚════════════════════════════════════════════════════════════════════════════╝
`);
