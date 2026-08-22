import { runRetailerServiceTests } from './unit/retailerService.test.mjs';
import { runCatalogAndAiTests } from './unit/catalog.test.mjs';

async function main() {
  console.log('==============================================');
  console.log('   INSIGHT NEXUS PRO - QA TEST SUITE RUNNER   ');
  console.log('==============================================\n');

  try {
    await runRetailerServiceTests();
    console.log('');
    await runCatalogAndAiTests();
    console.log('\n==============================================');
    console.log('  ✨ ALL UNIT & DOMAIN TESTS PASSED (100%)    ');
    console.log('==============================================');
  } catch (error) {
    console.error('\n❌ TEST FAILED:', error);
    process.exit(1);
  }
}

main();
