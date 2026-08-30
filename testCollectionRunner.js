#!/usr/bin/env node

/**
 * Test Collection Runner
 * Runs test collections in sequence with detailed reporting
 * 
 * Usage:
 *   node testCollectionRunner.js [collectionName] [project]
 * 
 * Examples:
 *   node testCollectionRunner.js operations chromium
 *   node testCollectionRunner.js all
 *   node testCollectionRunner.js authentication firefox
 */

const { exec } = require('child_process');
const path = require('path');
const testCollections = require('./testCollections');

class TestCollectionRunner {
  constructor() {
    this.results = {
      totalSuites: 0,
      passedSuites: 0,
      failedSuites: 0,
      totalTests: 0,
      details: []
    };
    this.project = 'chromium';
  }

  /**
   * Get available collections
   */
  getAvailableCollections() {
    return Object.keys(testCollections);
  }

  /**
   * Get collection details
   */
  getCollectionInfo(collectionName) {
    if (!testCollections[collectionName]) {
      return null;
    }
    return testCollections[collectionName];
  }

  /**
   * Run a single test
   */
  runTest(testFile, pattern = null, project = 'chromium') {
    return new Promise((resolve) => {
      let command = `npx playwright test ${testFile} --project=${project}`;
      
      if (pattern) {
        command += ` -g "${pattern}"`;
      }

      console.log(`\n📝 Running: ${testFile}`);
      if (pattern) {
        console.log(`   Pattern: "${pattern}"`);
      }

      exec(command, (error, stdout, stderr) => {
        resolve({
          success: !error,
          stdout,
          stderr,
          testFile,
          pattern
        });
      });
    });
  }

  /**
   * Run entire collection
   */
  async runCollection(collectionName, project = 'chromium') {
    this.project = project;
    const collection = this.getCollectionInfo(collectionName);

    if (!collection) {
      console.error(`\n❌ Collection not found: ${collectionName}`);
      console.log(`\nAvailable collections: ${this.getAvailableCollections().join(', ')}`);
      return false;
    }

    console.log('\n' + '='.repeat(80));
    console.log(`🚀 Running Collection: ${collection.name}`);
    console.log(`📌 Description: ${collection.description}`);
    console.log(`🖥️  Project: ${project}`);
    console.log('='.repeat(80));

    this.results.totalSuites = collection.tests.length;

    for (const test of collection.tests) {
      console.log(`\n${'─'.repeat(80)}`);
      console.log(`Test Suite: ${test.name}`);
      console.log(`${'─'.repeat(80)}`);

      const result = await this.runTest(test.file, test.pattern, project);

      this.results.details.push({
        name: test.name,
        file: test.file,
        success: result.success,
        output: result.stdout,
        errors: result.stderr
      });

      if (result.success) {
        this.results.passedSuites++;
        console.log(`✅ PASSED: ${test.name}`);
      } else {
        this.results.failedSuites++;
        console.log(`❌ FAILED: ${test.name}`);
        if (result.stderr) {
          console.log(`   Error: ${result.stderr.substring(0, 200)}`);
        }
      }
    }

    this.printSummary();
    return this.results.failedSuites === 0;
  }

  /**
   * Print summary report
   */
  printSummary() {
    console.log('\n' + '='.repeat(80));
    console.log('📊 TEST COLLECTION SUMMARY');
    console.log('='.repeat(80));
    console.log(`Total Suites: ${this.results.totalSuites}`);
    console.log(`✅ Passed:    ${this.results.passedSuites}`);
    console.log(`❌ Failed:    ${this.results.failedSuites}`);
    console.log('='.repeat(80));

    if (this.results.failedSuites === 0) {
      console.log('\n🎉 ALL TESTS PASSED! 🎉\n');
      process.exit(0);
    } else {
      console.log(`\n⚠️  ${this.results.failedSuites} test suite(s) failed\n`);
      process.exit(1);
    }
  }

  /**
   * Show available collections and usage
   */
  showHelp() {
    console.log('\n' + '='.repeat(80));
    console.log('🧪 TEST COLLECTION RUNNER - Help');
    console.log('='.repeat(80));
    console.log('\nUsage: node testCollectionRunner.js [collectionName] [project]\n');

    console.log('Available Collections:');
    for (const [key, config] of Object.entries(testCollections)) {
      console.log(`  • ${key}`);
      console.log(`    └─ ${config.description}`);
      console.log(`    └─ Tests: ${config.tests.length}`);
    }

    console.log('\nSupported Projects:');
    console.log('  • chromium (default)');
    console.log('  • firefox');
    console.log('  • webkit');
    console.log('  • msedge');

    console.log('\nExamples:');
    console.log('  node testCollectionRunner.js operations');
    console.log('  node testCollectionRunner.js all chromium');
    console.log('  node testCollectionRunner.js authentication firefox');
    console.log('\n' + '='.repeat(80) + '\n');
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);
  const runner = new TestCollectionRunner();

  // Show help if no arguments
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    runner.showHelp();
    console.log('Available collections:', runner.getAvailableCollections().join(', '));
    return;
  }

  const collectionName = args[0];
  const project = args[1] || 'chromium';

  // Validate collection
  if (!runner.getAvailableCollections().includes(collectionName)) {
    console.error(`\n❌ Invalid collection: ${collectionName}`);
    console.log(`\nAvailable collections: ${runner.getAvailableCollections().join(', ')}`);
    runner.showHelp();
    process.exit(1);
  }

  // Run collection
  const success = await runner.runCollection(collectionName, project);
  process.exit(success ? 0 : 1);
}

// Run if called directly
if (require.main === module) {
  main().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = TestCollectionRunner;
