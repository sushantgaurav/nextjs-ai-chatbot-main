#!/usr/bin/env node

// Test script to verify Azure OpenAI configuration
require('dotenv').config();

console.log('🔍 Testing Azure OpenAI Configuration...\n');

// Check environment variables
const azureEndpoint = process.env.AZURE_OPENAI_ENDPOINT;
const azureApiKey = process.env.AZURE_OPENAI_API_KEY;
const azureDeploymentName = process.env.AZURE_OPENAI_DEPLOYMENT_NAME;

console.log('📋 Environment Variables:');
console.log(`AZURE_OPENAI_ENDPOINT: ${azureEndpoint ? '✅ Set' : '❌ Not set'}`);
console.log(`AZURE_OPENAI_API_KEY: ${azureApiKey ? '✅ Set' : '❌ Not set'}`);
console.log(`AZURE_OPENAI_DEPLOYMENT_NAME: ${azureDeploymentName ? '✅ Set' : '❌ Not set'}`);

if (azureEndpoint) {
  console.log(`Endpoint URL: ${azureEndpoint}`);
}

if (azureDeploymentName) {
  console.log(`Deployment Name: ${azureDeploymentName}`);
}

// Check if all required variables are set
const isConfigured = azureEndpoint && azureApiKey && azureDeploymentName;

console.log(`\n🎯 Azure OpenAI Configuration: ${isConfigured ? '✅ Ready' : '❌ Incomplete'}`);

if (isConfigured) {
  console.log('\n🚀 Configuration looks good! The app will use Azure OpenAI Service.');
  console.log('\n📝 Next steps:');
  console.log('1. Update the .env file with your actual Azure OpenAI credentials');
  console.log('2. Run: npm run dev');
  console.log('3. Test the chatbot in your browser');
} else {
  console.log('\n⚠️  Please update your .env file with the correct Azure OpenAI credentials:');
  console.log('- AZURE_OPENAI_ENDPOINT: Your Azure OpenAI endpoint URL');
  console.log('- AZURE_OPENAI_API_KEY: Your Azure OpenAI API key');
  console.log('- AZURE_OPENAI_DEPLOYMENT_NAME: Your deployment name');
}

console.log('\n🔧 To test the actual API call, run: node test-azure-api.js');
