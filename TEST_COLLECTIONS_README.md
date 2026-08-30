# Test Collection Runner - User Guide

## Overview

The Test Collection Runner is a Node.js-based orchestration system that allows you to run organized test suites as collections. Instead of running all tests together, you can run specific collections of tests in a defined sequence.

## Project Structure

```
tests/
├── auth/
│   └── auth.spec.js              # Authentication tests
├── events/
│   └── events.spec.js            # Event retrieval & filtering tests
├── operations/                    # NEW - Event operations tests
│   ├── create.spec.js            # Create event tests
│   ├── update.spec.js            # Update event price tests
│   └── delete.spec.js            # Delete event tests
└── post.spec.js                  # Legacy tests (can be removed)

testCollections.js                # Test collection configuration
testCollectionRunner.js           # Main runner script
```

## Available Test Collections

### 1. **operations** - Event Operations Collection
Complete event lifecycle testing: Create → Update → Delete
```bash
node testCollectionRunner.js operations
```

### 2. **authentication** - Authentication Collection
All authentication-related tests
```bash
node testCollectionRunner.js authentication
```

### 3. **events** - Events Retrieval Collection
All event retrieval and filtering tests
```bash
node testCollectionRunner.js events
```

### 4. **all** - Complete Test Suite
Run all tests in sequence: Auth → Events → Operations
```bash
node testCollectionRunner.js all
```

## Usage

### Basic Usage
```bash
# Run operations collection (default: chromium)
node testCollectionRunner.js operations

# Run all tests
node testCollectionRunner.js all

# Show help
node testCollectionRunner.js --help
```

### Advanced Usage
```bash
# Run operations collection on Firefox
node testCollectionRunner.js operations firefox

# Run authentication collection on WebKit
node testCollectionRunner.js authentication webkit

# Run complete suite on Edge
node testCollectionRunner.js all msedge
```

## Supported Browsers/Projects

- **chromium** (default) - Chromium browser
- **firefox** - Firefox browser
- **webkit** - WebKit browser
- **msedge** - Microsoft Edge browser

## Test Collection Details

### Operations Collection
**File Structure:**
```
tests/operations/
├── create.spec.js   - Creates event with price 1500
├── update.spec.js   - Updates price 1500 → 100
└── delete.spec.js   - Deletes the event
```

**Execution Flow:**
1. **Create Event Test** - Creates a new event
   - Login → Create event with price 1500 → Verify creation

2. **Update Event Test** - Updates event price
   - Login → Create event → Update price to 100 → Verify update

3. **Delete Event Test** - Deletes event
   - Login → Create event → Delete → Verify deletion

### Authentication Collection
Tests user registration, login, and profile retrieval.

### Events Collection
Tests event listing, filtering, searching, and pagination.

## Output & Reporting

The runner provides detailed output:

```
================================================================================
🚀 Running Collection: Event Operations Collection
📌 Description: Complete event lifecycle: Create → Update → Delete
🖥️  Project: chromium
================================================================================

────────────────────────────────────────────────────────────────────────────────
Test Suite: Create Event Test
────────────────────────────────────────────────────────────────────────────────

=== Create Event Test ===
Step 1: Creating new event...
Status: 201
✅ Event created successfully!
   Event ID: 108267
   Title: Test Event for Operations
   Price: 1500
   Category: Conference

✅ PASSED: Create Event Test

[... more tests ...]

================================================================================
📊 TEST COLLECTION SUMMARY
================================================================================
Total Suites: 3
✅ Passed:    3
❌ Failed:    0
================================================================================

🎉 ALL TESTS PASSED! 🎉
```

## Configuration

Edit `testCollections.js` to:
- Add new test collections
- Modify test execution order
- Add/remove tests from collections
- Change collection names or descriptions

### Example: Adding a New Collection

```javascript
myCollection: {
  name: "My Custom Collection",
  description: "Description of what this collection does",
  tests: [
    {
      name: "Test 1",
      file: "tests/path/to/test.spec.js",
      pattern: "test name pattern"
    },
    // Add more tests...
  ]
}
```

## Features

✅ Sequential test execution  
✅ Multiple browser/project support  
✅ Detailed pass/fail reporting  
✅ Error logging and messages  
✅ Flexible test organization  
✅ Easy to extend and customize  
✅ HTML report generation support  

## Tips & Best Practices

1. **Run collections in order**: Start with authentication → events → operations
2. **Use chromium for CI/CD**: Default browser is most reliable for automation
3. **Test isolately**: Each test creates its own data (no dependencies)
4. **View HTML reports**: After running tests, use:
   ```bash
   npx playwright show-report
   ```

## Troubleshooting

### Collection not found
```bash
# List available collections
node testCollectionRunner.js --help
```

### Tests failing in a collection
1. Check individual test file:
   ```bash
   npx playwright test tests/operations/create.spec.js
   ```
2. Verify API connectivity
3. Check authentication credentials in test files

### Environment-specific issues
Run on different browsers to isolate issues:
```bash
node testCollectionRunner.js operations firefox
```

## Integration with CI/CD

```yaml
# Example GitHub Actions
- name: Run Test Collections
  run: |
    node testCollectionRunner.js all chromium
```

---

**Happy Testing! 🚀**
