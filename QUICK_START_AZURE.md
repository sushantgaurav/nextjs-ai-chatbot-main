# Quick Start: Azure OpenAI + Vercel Deployment

## ✅ What's Been Configured

Your Next.js AI chatbot is now ready to deploy to Vercel with Azure OpenAI Service! Here's what has been set up:

### 1. Azure AI SDK Integration
- ✅ Installed `@ai-sdk/azure` package
- ✅ Updated `lib/ai/providers.ts` to support Azure OpenAI
- ✅ Updated `lib/ai/models.ts` to show Azure OpenAI models
- ✅ Created `.env.example` with Azure configuration

### 2. Smart Configuration
The app automatically detects your Azure OpenAI configuration:
- **If Azure env vars are set**: Uses Azure OpenAI Service
- **If not set**: Falls back to default xAI models via AI Gateway

## 🚀 Quick Deployment Steps

### 1. Set up Azure OpenAI Service
```bash
# Get these from Azure Portal:
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_KEY=your-api-key-here
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment-name
```

### 2. Deploy to Vercel
1. Push to GitHub: `git push origin main`
2. Connect to Vercel: [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy! 🎉

### 3. Required Environment Variables
```env
AUTH_SECRET=your-random-secret
DATABASE_URL=your-database-url
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment
```

## 📋 Environment Variables Checklist

**Required for Azure OpenAI:**
- [ ] `AZURE_OPENAI_ENDPOINT`
- [ ] `AZURE_OPENAI_API_KEY`
- [ ] `AZURE_OPENAI_DEPLOYMENT_NAME`

**Required for App:**
- [ ] `AUTH_SECRET`
- [ ] `DATABASE_URL`

**Optional:**
- [ ] `REDIS_URL` (for resumable streams)
- [ ] `BLOB_READ_WRITE_TOKEN` (for file uploads)

## 🔧 Local Development

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local with your Azure OpenAI credentials

# Run development server
npm run dev
```

## 📚 Full Documentation

See `AZURE_DEPLOYMENT.md` for detailed deployment instructions and troubleshooting.

## 🎯 Next Steps

1. **Set up Azure OpenAI Service** in Azure Portal
2. **Create a deployment** for your preferred model (GPT-4, GPT-3.5-turbo, etc.)
3. **Push your code** to GitHub
4. **Deploy to Vercel** and add environment variables
5. **Test your chatbot** with Azure OpenAI!

Your chatbot will now use Azure OpenAI Service instead of the default xAI models when properly configured! 🚀
