# Deploying Next.js AI Chatbot to Vercel with Azure OpenAI Service

This guide will help you deploy the Next.js AI Chatbot to Vercel and configure it to use Azure OpenAI Service.

## Prerequisites

1. **Azure OpenAI Service**: You need an active Azure OpenAI Service resource
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
3. **GitHub Account**: For connecting your repository to Vercel

## Step 1: Set up Azure OpenAI Service

### 1.1 Create Azure OpenAI Resource
1. Go to [Azure Portal](https://portal.azure.com)
2. Create a new "Azure OpenAI" resource
3. Note down your:
   - **Endpoint URL** (e.g., `https://your-resource-name.openai.azure.com/`)
   - **API Key** (found in "Keys and Endpoint" section)
   - **Deployment Name** (create a deployment for GPT-4 or GPT-3.5-turbo)

### 1.2 Create Deployment
1. In your Azure OpenAI resource, go to "Model deployments"
2. Create a new deployment with your preferred model (e.g., GPT-4, GPT-3.5-turbo)
3. Note the deployment name

## Step 2: Prepare Your Repository

### 2.1 Push to GitHub
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit with Azure OpenAI support"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo-name.git
git push -u origin main
```

### 2.2 Environment Variables
Create a `.env.local` file for local development:
```bash
# Copy the example file
cp .env.example .env.local
```

Edit `.env.local` with your values:
```env
# Authentication
AUTH_SECRET=your-random-secret-here

# Database (use Vercel Postgres or Neon)
DATABASE_URL=your-database-url-here

# Azure OpenAI Service Configuration
AZURE_OPENAI_ENDPOINT=https://your-resource-name.openai.azure.com/
AZURE_OPENAI_API_KEY=your-azure-openai-api-key-here
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment-name-here
```

## Step 3: Deploy to Vercel

### 3.1 Connect Repository
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it's a Next.js project

### 3.2 Configure Environment Variables
In the Vercel project settings, add these environment variables:

**Required:**
- `AUTH_SECRET`: Generate a random secret (e.g., using `openssl rand -base64 32`)
- `DATABASE_URL`: Your database connection string
- `AZURE_OPENAI_ENDPOINT`: Your Azure OpenAI endpoint URL
- `AZURE_OPENAI_API_KEY`: Your Azure OpenAI API key
- `AZURE_OPENAI_DEPLOYMENT_NAME`: Your deployment name

**Optional:**
- `REDIS_URL`: For resumable streams (use Upstash Redis)
- `BLOB_READ_WRITE_TOKEN`: For file uploads (Vercel Blob)
- `AI_GATEWAY_API_KEY`: If you want to use other models via AI Gateway

### 3.3 Deploy
1. Click "Deploy" in Vercel
2. Wait for the deployment to complete
3. Your app will be available at `https://your-project-name.vercel.app`

## Step 4: Set up Database (Required)

### Option A: Vercel Postgres (Recommended)
1. In your Vercel project, go to "Storage" tab
2. Create a new Postgres database
3. Copy the connection string to `DATABASE_URL` environment variable
4. Run database migrations (Vercel will handle this automatically)

### Option B: Neon Database
1. Sign up at [neon.tech](https://neon.tech)
2. Create a new database
3. Copy the connection string to `DATABASE_URL` environment variable

## Step 5: Test Your Deployment

1. Visit your deployed app
2. Create an account or sign in
3. Start a new chat
4. Verify that the AI responses are coming from your Azure OpenAI service

## Configuration Details

### Model Selection
The app will automatically use Azure OpenAI when the following environment variables are set:
- `AZURE_OPENAI_ENDPOINT`
- `AZURE_OPENAI_API_KEY` 
- `AZURE_OPENAI_DEPLOYMENT_NAME`

If these are not set, it will fall back to the default xAI models via AI Gateway.

### Supported Azure OpenAI Models
- GPT-4
- GPT-4 Turbo
- GPT-3.5-turbo
- Any other model you have deployed in Azure OpenAI

## Troubleshooting

### Common Issues

1. **"Model not found" error**
   - Verify your deployment name matches exactly
   - Ensure the deployment is active in Azure

2. **Authentication errors**
   - Check your API key is correct
   - Verify the endpoint URL format

3. **Database connection issues**
   - Ensure `DATABASE_URL` is properly set
   - Check if the database is accessible from Vercel

4. **Build failures**
   - Check the build logs in Vercel dashboard
   - Ensure all environment variables are set

### Environment Variable Checklist
- [ ] `AUTH_SECRET` - Random secret for authentication
- [ ] `DATABASE_URL` - Database connection string
- [ ] `AZURE_OPENAI_ENDPOINT` - Azure OpenAI endpoint
- [ ] `AZURE_OPENAI_API_KEY` - Azure OpenAI API key
- [ ] `AZURE_OPENAI_DEPLOYMENT_NAME` - Deployment name

## Cost Optimization

1. **Azure OpenAI**: Monitor usage in Azure Portal
2. **Vercel**: Free tier includes 100GB bandwidth and 100GB-hours of serverless function execution
3. **Database**: Use Vercel Postgres free tier or Neon free tier

## Security Best Practices

1. Never commit `.env.local` or `.env` files
2. Use strong, random values for `AUTH_SECRET`
3. Regularly rotate your Azure OpenAI API keys
4. Enable authentication in your app to control access

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Azure OpenAI Documentation](https://docs.microsoft.com/en-us/azure/cognitive-services/openai/)
- [AI SDK Documentation](https://sdk.vercel.ai/docs)
