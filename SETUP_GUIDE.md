# Portfolio Backend Setup Guide

## Overview
This portfolio includes a complete backend with database integration for managing blogs, documentation, and video content.

## Features
- ✅ PostgreSQL database with Supabase (free tier)
- ✅ Prisma ORM for type-safe database access
- ✅ Rich text editor (TipTap) for content creation
- ✅ Simple password-based authentication
- ✅ Admin dashboard for content management
- ✅ API routes for CRUD operations
- ✅ Support for blogs, documentation, and YouTube videos

## Setup Instructions

### 1. Create a Supabase Account
1. Go to [Supabase](https://supabase.com)
2. Create a free account and new project
3. Get your project URL and API keys from Settings > API

### 2. Configure Environment Variables
Update the `.env.local` file with your actual values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_KEY=your_service_key_here

# Database URL (from Supabase Settings > Database)
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres

# Authentication
# Admin login route: /XTpSdz9-CQcg-Sristy
ADMIN_PASSWORD=XTpSdz9CQcgSristy2024!  # Change this to your secure password
JWT_SECRET=generate_a_random_32_char_string_here

# Storage Bucket (for image uploads)
NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET=portfolio-images
```

### 3. Set Up Supabase Storage
1. Go to your Supabase dashboard
2. Navigate to Storage section
3. Create a new bucket called `portfolio-images`
4. Set it to public (for image access)
5. Add the following RLS policies:
   - Allow authenticated users to upload
   - Allow public to view

### 4. Initialize Database
Run Prisma migrations to create database tables:

```bash
npx prisma generate
npx prisma db push
```

### 5. Access Admin Dashboard
1. Start the development server: `npm run dev`
2. Navigate to: `http://localhost:3000/XTpSdz9-CQcg-Sristy`
3. Enter your admin password (from .env.local)
4. You'll be redirected to the dashboard

## Admin Routes
- **Login**: `/XTpSdz9-CQcg-Sristy`
- **Dashboard**: `/XTpSdz9-CQcg-Sristy/dashboard`
- **Content Management**: `/XTpSdz9-CQcg-Sristy/dashboard/content`
- **Video Management**: `/XTpSdz9-CQcg-Sristy/dashboard/videos`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with password
- `POST /api/auth/logout` - Logout

### Content (Blogs & Documentation)
- `GET /api/content` - Get all content
- `POST /api/content` - Create new content (auth required)
- `GET /api/content/[id]` - Get specific content
- `PUT /api/content/[id]` - Update content (auth required)
- `DELETE /api/content/[id]` - Delete content (auth required)

### Videos
- `GET /api/videos` - Get all videos
- `POST /api/videos` - Add new video (auth required)
- `GET /api/videos/[id]` - Get specific video
- `PUT /api/videos/[id]` - Update video (auth required)
- `DELETE /api/videos/[id]` - Delete video (auth required)

## Content Types
- **Blog**: Regular blog posts
- **Documentation**: Technical documentation
- **Videos**: YouTube video embeds

## Security Notes
1. Change the default admin password in `.env.local`
2. Generate a secure JWT secret
3. Keep your Supabase service key private
4. The admin route is intentionally obscure for security

## Troubleshooting

### Database Connection Issues
- Verify your DATABASE_URL is correct
- Check if Supabase project is active
- Ensure your IP is whitelisted (if applicable)

### Authentication Issues
- Verify ADMIN_PASSWORD matches in .env.local
- Clear browser cookies if login fails
- Check JWT_SECRET is set

### Prisma Issues
If you encounter Prisma errors:
```bash
npx prisma generate
npx prisma db push --force-reset  # WARNING: This will reset your database
```

## Next Steps
1. Customize the admin dashboard UI
2. Add image upload functionality
3. Implement search and filtering
4. Add more content types as needed
5. Set up automated backups