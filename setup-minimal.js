#!/usr/bin/env node

// Script to help set up minimal configuration for testing
const fs = require('fs');
const crypto = require('crypto');

console.log('🚀 Setting up minimal configuration for Azure OpenAI testing...\n');

// Generate a random AUTH_SECRET
const authSecret = crypto.randomBytes(32).toString('base64');

console.log('📝 Here\'s your minimal .env configuration:');
console.log('=====================================');
console.log(`AUTH_SECRET=${authSecret}`);
console.log('AZURE_OPENAI_ENDPOINT=https://your-resource-name.openai.azure.com/');
console.log('AZURE_OPENAI_API_KEY=your-azure-openai-api-key-here');
console.log('AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment-name-here');
console.log('=====================================\n');

console.log('📋 What you need to do:');
console.log('1. Update your .env file with the above values');
console.log('2. Replace the placeholder values with your actual Azure OpenAI credentials');
console.log('3. Run: npm run dev');
console.log('4. Test the chatbot!\n');

console.log('💡 Note: Without DATABASE_URL, the app will work but won\'t save chat history.');
console.log('   You can add a database later using the guide in DATABASE_SETUP.md\n');

console.log('🔧 To test your configuration:');
console.log('   node test-azure-config.js');
console.log('   node test-azure-api.js');
