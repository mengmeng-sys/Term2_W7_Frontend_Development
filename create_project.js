const { execSync } = require('child_process');
const lab=0;
for (let i = 1; i <=1; i++) {
  const projectName = `Lab${lab}.${i}`;
  console.log(`Creating ${projectName}...`);
  
  try {
    execSync(`npm create vite@latest ${projectName} -- --template react`, {
      stdio: 'inherit'
    });
    console.log(`✓ ${projectName} created`);
  } catch (error) {
    console.error(`✗ Failed to create ${projectName}`);
  }
}
