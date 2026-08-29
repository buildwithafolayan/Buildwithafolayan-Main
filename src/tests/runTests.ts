import { runSelfVerification } from './contactValidation.test';

async function main() {
  try {
    const result = await runSelfVerification();
    console.log(JSON.stringify(result, null, 2));
    if (!result.passed) {
      process.exit(1);
    }
  } catch (error) {
    console.error('Test execution failed with unexpected error:', error);
    process.exit(1);
  }
}

main();
