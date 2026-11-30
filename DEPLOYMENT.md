# Deployment Guide

This document provides instructions for deploying KiranaConnect to production.

## Prerequisites

- GitHub account
- Vercel account (for frontend)
- Render account (for backend)
- MongoDB Atlas account (for database)
- Supabase project (for authentication)
- MapTiler account (for maps)
- OpenAI API key (optional, can use mock AI)

## Frontend Deployment (Vercel)

### Setup

1. **Connect Repository to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository
   - Select the root directory (not `/server`)

2. **Configure Environment Variables**
   
   Add the following environment variables in Vercel dashboard:
   
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_MAPTILER_API_KEY=your_maptiler_api_key
   ```

3. **Deploy**
   - Vercel will automatically detect the Vite configuration
   - Click "Deploy"
   - Your frontend will be live at `https://your-project.vercel.app`

### Automatic Deployments

- Vercel automatically deploys on every push to `main`
- Preview deployments are created for pull requests

## Backend Deployment (Render)

### Setup

1. **Create MongoDB Database**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Create a database user
   - Whitelist Render's IP addresses (or use `0.0.0.0/0` for all IPs)
   - Copy your connection string

2. **Connect Repository to Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `/server` directory as the root

3. **Configure Environment Variables**
   
   Add the following environment variables in Render dashboard:
   
   ```
   NODE_ENV=production
   PORT=10000
   MONGODB_URI=your_mongodb_connection_string
   OPENAI_API_KEY=your_openai_api_key
   USE_MOCK_AI=true (set to false if using real OpenAI)
   CLIENT_URL=https://your-project.vercel.app
   ```

4. **Deploy**
   - Render will use the `render.yaml` configuration
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Your API will be live at `https://kiranaconnect-api.onrender.com`

### Update Frontend API URL

After deploying the backend, update your frontend to use the production API URL:

1. Add `VITE_API_URL` environment variable in Vercel
2. Update API calls in `src/services/api.ts` to use this URL

### Automatic Deployments

- Render automatically deploys on every push to `main`
- Free tier services may sleep after 15 minutes of inactivity

## Database Setup

### MongoDB Collections

The application will automatically create the following collections:

- `shops` - Store information
- `orders` - Order data
- `users` - User accounts (via Supabase)

### Row Level Security (Supabase)

Ensure RLS is enabled for all tables in Supabase:

1. Go to Supabase Dashboard → Authentication → Policies
2. Enable RLS for each table
3. Create policies for read/write access
4. See `supabase/migrations/` for reference policies (if available)

## Security Checklist

- [ ] All environment variables are set correctly
- [ ] `.env` files are not committed to git
- [ ] Supabase RLS is enabled on all tables
- [ ] MongoDB connection uses authentication
- [ ] API keys are rotated regularly
- [ ] CORS is configured to allow only your frontend domain
- [ ] Rate limiting is enabled on API endpoints

## Monitoring

### Frontend (Vercel)

- View deployment logs in Vercel dashboard
- Monitor build times and errors
- Check Analytics for traffic data

### Backend (Render)

- View application logs in Render dashboard
- Monitor response times and errors
- Set up health check alerts

### Database (MongoDB Atlas)

- Monitor database performance
- Set up alerts for high usage
- Configure backups

## Troubleshooting

### Frontend Not Loading

1. Check Vercel deployment logs
2. Verify environment variables are set
3. Check browser console for errors
4. Verify API URL is correct

### Backend Not Responding

1. Check Render service logs
2. Verify MongoDB connection
3. Check if service is sleeping (free tier)
4. Verify environment variables

### Database Connection Issues

1. Check MongoDB Atlas network access
2. Verify connection string is correct
3. Check database user permissions
4. Look for timeout errors in logs

## Cost Estimates

- **Vercel**: Free tier includes 100GB bandwidth
- **Render**: Free tier includes 750 hours/month
- **MongoDB Atlas**: Free tier includes 512MB storage
- **Supabase**: Free tier includes 50,000 monthly active users
- **MapTiler**: Free tier includes 100,000 map views/month
- **OpenAI**: Pay per use (or use mock AI for free)

## Support

For issues and questions:

- Check application logs first
- Review environment variables
- Consult service documentation
- Open an issue on GitHub
