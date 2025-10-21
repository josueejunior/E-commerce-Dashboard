# 🚀 Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js
- Prisma
- MongoDB client
- Markdown editor
- Tailwind CSS
- And more...

### 2. Configure MongoDB

You have two options:

#### Option A: MongoDB Atlas (Cloud - Recommended for beginners)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier available)
4. Click "Connect" → "Connect your application"
5. Copy the connection string

#### Option B: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/blog-cms`

### 3. Set Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="your-mongodb-connection-string-here"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

**Important**: Replace `your-mongodb-connection-string-here` with your actual MongoDB connection string!

Example for MongoDB Atlas:
```env
DATABASE_URL="mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/blog-cms?retryWrites=true&w=majority"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 4. Initialize Database

Run these commands to set up your database:

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push
```

### 5. Start Development Server

```bash
npm run dev
```

Your blog CMS will be available at: http://localhost:3000

## 🎯 First Steps After Setup

### 1. Visit the Homepage
- Open http://localhost:3000
- You'll see the public blog homepage

### 2. Access Admin Dashboard
- Go to http://localhost:3000/admin
- This is where you manage all your content

### 3. Create Your First Post
- Click "New Post" in the admin dashboard
- Fill in the details:
  - **Title**: Your post title
  - **Excerpt**: Short summary
  - **Content**: Full post content in Markdown
  - **Author**: Your name
  - **Categories**: e.g., "Technology, Tutorial"
  - **Tags**: e.g., "nextjs, react, cms"
- Check "Publish immediately" to make it live
- Click "Create Post"

### 4. View Your Post
- Go back to the homepage
- You'll see your new post!
- Click it to view the full content

## 📝 Markdown Guide

The editor supports full Markdown syntax:

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*

- Bullet point
- Another point

1. Numbered list
2. Second item

[Link text](https://example.com)

![Image alt text](https://example.com/image.jpg)

> Quote block

`inline code`

\`\`\`javascript
// Code block
console.log('Hello World');
\`\`\`

| Column 1 | Column 2 |
|----------|----------|
| Data 1   | Data 2   |
```

## 🔍 SEO Features

For each post, you can optimize:

1. **Meta Title**: Custom title for search engines
2. **Meta Description**: Description shown in search results
3. **Meta Keywords**: Keywords for search engines
4. **OpenGraph Tags**: For social media sharing
5. **Slug**: Auto-generated from title, SEO-friendly URL

## 🎨 Customization

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-darker-color',
    // etc.
  },
}
```

### Modify Layouts

- Homepage: `app/page.tsx`
- Blog post: `app/blog/[slug]/page.tsx`
- Admin: `app/admin/page.tsx`

## 🐛 Common Issues

### "Can't connect to database"
- Check your MongoDB connection string
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify username and password

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Prisma issues
```bash
npx prisma generate
npx prisma db push
```

### Build errors
```bash
rm -rf .next
npm run dev
```

## 📊 Project Structure Overview

```
blog-cms/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   ├── blog/              # Public blog pages
│   └── page.tsx           # Homepage
├── components/            # React components
├── lib/                   # Utilities
├── prisma/                # Database schema
└── public/                # Static files
```

## 🚀 Deployment Checklist

Before deploying to production:

1. [ ] Set production DATABASE_URL
2. [ ] Set NEXT_PUBLIC_SITE_URL to your domain
3. [ ] Run `npm run build` to test
4. [ ] Configure MongoDB for production access
5. [ ] Set up environment variables on hosting platform
6. [ ] Deploy!

## 💡 Pro Tips

1. **Use Prisma Studio** to view your database:
   ```bash
   npx prisma studio
   ```

2. **Create drafts** before publishing - uncheck "Publish immediately"

3. **Use categories** to organize content by topic

4. **Use tags** for cross-referencing related content

5. **Mark important posts as featured** to highlight them on homepage

6. **Optimize SEO fields** for better search engine visibility

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review the code comments
- Check the Prisma schema in `prisma/schema.prisma`
- Look at example posts in the admin dashboard

---

Happy blogging! 🎉

