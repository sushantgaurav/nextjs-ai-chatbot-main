#!/usr/bin/env node

// Test script to verify the provider configuration
require('dotenv').config();

console.log('🔧 Testing Provider Configuration...\n');

// Simulate the provider configuration logic
const azureEndpoint = process.env.AZURE_OPENAI_ENDPOINT;
const azureApiKey = process.env.AZURE_OPENAI_API_KEY;
const azureDeploymentName = process.env.AZURE_OPENAI_DEPLOYMENT_NAME;

const useAzureOpenAI = azureEndpoint && azureApiKey && azureDeploymentName;

console.log('📋 Environment Check:');
console.log(`AZURE_OPENAI_ENDPOINT: ${azureEndpoint ? '✅ Set' : '❌ Not set'}`);
console.log(`AZURE_OPENAI_API_KEY: ${azureApiKey ? '✅ Set' : '❌ Not set'}`);
console.log(`AZURE_OPENAI_DEPLOYMENT_NAME: ${azureDeploymentName ? '✅ Set' : '❌ Not set'}`);

console.log(`\n🎯 Provider Selection: ${useAzureOpenAI ? 'Azure OpenAI' : 'AI Gateway (xAI)'}`);

if (useAzureOpenAI) {
  console.log('\n✅ The app will use Azure OpenAI Service');
  console.log('📡 Requests will be sent to:', azureEndpoint);
  console.log('🤖 Using deployment:', azureDeploymentName);
} else {
  console.log('\n⚠️  The app will fall back to AI Gateway (xAI models)');
  console.log('💡 To use Azure OpenAI, set all three environment variables:');
  console.log('   - AZURE_OPENAI_ENDPOINT');
  console.log('   - AZURE_OPENAI_API_KEY');
  console.log('   - AZURE_OPENAI_DEPLOYMENT_NAME');
}

console.log('\n🚀 To test the actual provider, run: npm run dev');
console.log('📝 Then check the browser console for API requests');
