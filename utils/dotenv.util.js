const path = require('path');
const fs = require('fs');

function loadEnv(env) {
  const envFilePath = path.resolve('environments', `.${env}.env`);

  console.log('Environment file:', envFilePath);

  if (!fs.existsSync(envFilePath))
    throw new Error('Environment file not found');

  const environments = fs.readFileSync(envFilePath);
  const lines = environments.toString().split('\n');

  lines.forEach((line) => {
    const [key, value] = line.split('=');
    if (value) {
      process.env[key.trim()] = value.trim();
    }
  });
}

module.exports = { loadEnv };

