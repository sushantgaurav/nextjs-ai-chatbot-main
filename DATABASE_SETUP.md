# Database and Redis Setup Guide

## 🗄️ DATABASE_URL - For Chat History & User Data

### What it's used for:
- Storing chat conversations
- User authentication and accounts
- Chat history persistence
- User preferences

### How to get a DATABASE_URL:

#### Option 1: Vercel Postgres (Recommended - Free)
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Create a new project or select existing one
3. Go to "Storage" tab
4. Click "Create Database" → "Postgres"
5. Copy the connection string
6. Format: `postgres://username:password@host:port/database`

#### Option 2: Neon Database (Free tier available)
1. Go to [neon.tech](https://neon.tech)
2. Sign up for free account
3. Create a new project
4. Copy the connection string from dashboard
5. Format: `postgresql://username:password@host/database`

#### Option 3: Supabase (Free tier available)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string
5. Format: `postgresql://postgres:password@host:port/postgres`

#### Option 4: Railway (Free tier available)
1. Go to [railway.app](https://railway.app)
2. Create a new project
3. Add PostgreSQL service
4. Copy the connection string

### Example DATABASE_URL:
```
postgresql://username:password@ep-cool-darkness-123456.us-east-1.postgres.neon.tech/neondb?sslmode=require
```

## 🔄 REDIS_URL - For Resumable Streams (Optional)

### What it's used for:
- Resumable chat streams (if connection drops)
- Session caching
- Performance optimization
- Advanced streaming features

### How to get a REDIS_URL:

#### Option 1: Upstash Redis (Free tier available)
1. Go to [upstash.com](https://upstash.com)
2. Sign up for free account
3. Create a new Redis database
4. Copy the REST URL and Token
5. Format: `redis://default:password@host:port`

#### Option 2: Railway Redis
1. Go to [railway.app](https://railway.app)
2. Add Redis service to your project
3. Copy the connection string

#### Option 3: Redis Cloud (Free tier available)
1. Go to [redis.com/redis-enterprise-cloud](https://redis.com/redis-enterprise-cloud)
2. Sign up for free account
3. Create a new database
4. Copy the connection string

### Example REDIS_URL:
```
redis://default:password@ep-cool-darkness-123456.upstash.io:6379
```

## 🚀 Quick Setup (Recommended)

### For Vercel Deployment:
1. **Database**: Use Vercel Postgres (built-in)
2. **Redis**: Use Upstash Redis (free tier)

### For Local Development:
1. **Database**: Use Neon or Supabase (free)
2. **Redis**: Skip for now (optional)

## 📝 Environment Variables Format

```env
# Required for full functionality
DATABASE_URL=postgresql://username:password@host:port/database

# Optional for advanced features
REDIS_URL=redis://default:password@host:port

# Required for Azure OpenAI
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment

# Required for authentication
AUTH_SECRET=your-random-secret-here
```

## ⚡ Quick Start Without Database

If you want to test the Azure OpenAI integration first:

```env
# Minimal setup for testing
AUTH_SECRET=your-random-secret-here
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_DEPLOYMENT_NAME=your-deployment
```

The app will work but won't save chat history. You can add the database later!

## 🔧 Testing Your Setup

1. Update your `.env` file with the URLs
2. Run: `node test-azure-config.js`
3. Start the app: `npm run dev`
4. Test the chatbot functionality
