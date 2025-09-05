#!/usr/bin/env node

// Test script to make actual API call to Azure OpenAI
require('dotenv').config();

async function testAzureOpenAI() {
  console.log('🧪 Testing Azure OpenAI API Connection...\n');

  const azureEndpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const azureApiKey = process.env.AZURE_OPENAI_API_KEY;
  const azureDeploymentName = process.env.AZURE_OPENAI_DEPLOYMENT_NAME;

  // Check if all required variables are set
  if (!azureEndpoint || !azureApiKey || !azureDeploymentName) {
    console.log('❌ Missing required environment variables:');
    console.log(`AZURE_OPENAI_ENDPOINT: ${azureEndpoint ? '✅' : '❌'}`);
    console.log(`AZURE_OPENAI_API_KEY: ${azureApiKey ? '✅' : '❌'}`);
    console.log(`AZURE_OPENAI_DEPLOYMENT_NAME: ${azureDeploymentName ? '✅' : '❌'}`);
    console.log('\nPlease update your .env file with the correct credentials.');
    return;
  }

  console.log('📋 Configuration:');
  console.log(`Endpoint: ${azureEndpoint}`);
  console.log(`Deployment: ${azureDeploymentName}`);
  console.log(`API Key: ${azureApiKey.substring(0, 8)}...`);

  try {
    // Construct the API URL
    const apiUrl = `${azureEndpoint}openai/deployments/${azureDeploymentName}/chat/completions?api-version=2024-02-15-preview`;
    
    console.log(`\n🌐 Making request to: ${apiUrl}`);

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': azureApiKey,
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'user',
            content: 'Hello! This is a test message to verify Azure OpenAI connection.'
          }
        ],
        max_tokens: 50,
        temperature: 0.7,
      }),
    });

    console.log(`\n📊 Response Status: ${response.status} ${response.statusText}`);

    if (response.ok) {
      const data = await response.json();
      console.log('✅ Success! Azure OpenAI API is working correctly.');
      console.log('\n🤖 AI Response:');
      console.log(data.choices[0].message.content);
      
      console.log('\n📈 Usage Information:');
      if (data.usage) {
        console.log(`Prompt tokens: ${data.usage.prompt_tokens}`);
        console.log(`Completion tokens: ${data.usage.completion_tokens}`);
        console.log(`Total tokens: ${data.usage.total_tokens}`);
      }
    } else {
      const errorData = await response.text();
      console.log('❌ API request failed:');
      console.log(`Status: ${response.status}`);
      console.log(`Error: ${errorData}`);
      
      if (response.status === 401) {
        console.log('\n🔑 Authentication Error: Check your API key');
      } else if (response.status === 404) {
        console.log('\n🔍 Not Found: Check your endpoint URL and deployment name');
      } else if (response.status === 429) {
        console.log('\n⏰ Rate Limit: You may have exceeded your quota');
      }
    }
  } catch (error) {
    console.log('❌ Network Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check your internet connection');
    console.log('2. Verify the endpoint URL format');
    console.log('3. Ensure your Azure OpenAI service is active');
  }
}

// Run the test
testAzureOpenAI().catch(console.error);
