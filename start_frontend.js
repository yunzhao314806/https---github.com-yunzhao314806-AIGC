const { execSync } = require('child_process');
const path = require('path');

const frontendDir = path.join(__dirname, 'frontend');
console.log('Installing dependencies in:', frontendDir);

try {
    execSync('npm install', { cwd: frontendDir, stdio: 'inherit', timeout: 180000 });
    console.log('Dependencies installed successfully');
    execSync('npm run dev', { cwd: frontendDir, stdio: 'inherit' });
} catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
}