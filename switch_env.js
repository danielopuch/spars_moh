#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const devEnvPath = path.join(__dirname, '.env');
const prodEnvPath = path.join(__dirname, '.env.production');

const args = process.argv.slice(2);
const command = args[0];

if (command === 'dev' || command === 'development') {
    // Switch to development mode
    if (fs.existsSync(prodEnvPath)) {
        fs.copyFileSync(prodEnvPath, devEnvPath);
        // Modify the .env file to set development settings
        let envContent = fs.readFileSync(devEnvPath, 'utf8');
        envContent = envContent.replace('NODE_ENV=production', 'NODE_ENV=development');
        envContent = envContent.replace('ENABLE_BCRYPT=true', 'ENABLE_BCRYPT=false');
        envContent = envContent.replace('BCRYPT_SALT_ROUNDS=12', 'BCRYPT_SALT_ROUNDS=10');
        fs.writeFileSync(devEnvPath, envContent);

        console.log('🔧 Switched to DEVELOPMENT mode');
        console.log('⚠️  WARNING: Passwords will be stored in plain text');
        console.log('⚠️  This should NEVER be used in production!');
        console.log('✅ You can now run: node create_users_table.js');
    } else {
        console.error('❌ .env.production file not found');
    }
} else if (command === 'prod' || command === 'production') {
    // Switch to production mode
    if (fs.existsSync(prodEnvPath)) {
        fs.copyFileSync(prodEnvPath, devEnvPath);

        console.log('🔒 Switched to PRODUCTION mode');
        console.log('🔐 Passwords will be hashed with bcrypt');
        console.log('✅ Security features enabled');
        console.log('⚠️  Remember to recreate users with: node create_users_table.js');
    } else {
        console.error('❌ .env.production file not found');
    }
} else {
    console.log('🔧 Environment Switcher for SPARS');
    console.log('');
    console.log('Usage:');
    console.log('  node switch_env.js dev    - Switch to development mode (plain text passwords)');
    console.log('  node switch_env.js prod   - Switch to production mode (bcrypt passwords)');
    console.log('');
    console.log('Current mode:');
    if (fs.existsSync(devEnvPath)) {
        const envContent = fs.readFileSync(devEnvPath, 'utf8');
        const isDev = envContent.includes('ENABLE_BCRYPT=false');
        console.log(`  ${isDev ? '🔧 DEVELOPMENT' : '🔒 PRODUCTION'} mode active`);
    } else {
        console.log('  ❌ No .env file found');
    }
}
