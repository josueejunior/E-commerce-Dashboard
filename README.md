# Blog CMS - Content Management System

A modern, full-featured blog CMS built with Next.js, MongoDB, Prisma, and TypeScript. Features a powerful markdown editor, SEO optimization, and a beautiful admin dashboard.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green)
![Prisma](https://img.shields.io/badge/Prisma-5.18-2D3748)

## ✨ Features

- 📝 **Markdown Editor** - Rich markdown editing with live preview using SimpleMDE
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 🔍 **SEO Optimized** - Built-in meta tags, OpenGraph, and Twitter cards
- 📊 **Admin Dashboard** - Full-featured content management interface
- 🏷️ **Categories & Tags** - Organize content with categories and tags
- ⭐ **Featured Posts** - Highlight important content on the homepage
- 📈 **View Tracking** - Track post views and engagement
- 🚀 **Fast Performance** - Server-side rendering and static generation
- 🎯 **Type Safe** - Full TypeScript support
- 📱 **Responsive** - Works perfectly on all devices

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB with Prisma ORM
- **Styling**: Tailwind CSS
- **Markdown**: SimpleMDE Editor & React Markdown
- **UI Components**: Custom React components
- **Notifications**: React Hot Toast

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A MongoDB database (local or cloud-based like MongoDB Atlas)
- npm or yarn package manager

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/blog-cms?retryWrites=true&w=majority"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Replace the MongoDB connection string with your actual database credentials.

### 3. Initialize Prisma

Generate the Prisma client and sync your database:

```bash
npx prisma generate
npx prisma db push
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
├── app/
│   ├── admin/              # Admin dashboard pages
│   │   ├── posts/
│   │   │   ├── new/       # Create new post
│   │   │   └── [id]/edit/ # Edit existing post
│   │   ├── layout.tsx     # Admin layout
│   │   └── page.tsx       # Posts list
│   ├── api/
│   │   └── posts/         # API routes for CRUD operations
│   ├── blog/
│   │   └── [slug]/        # Individual blog post pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── BlogCard.tsx       # Blog post card component
│   └── MarkdownEditor.tsx # Markdown editor component
├── lib/
│   └── prisma.ts          # Prisma client instance
├── prisma/
│   └── schema.prisma      # Database schema
└── public/                # Static assets
```

## 🎯 Usage

### Admin Dashboard

Access the admin dashboard at `/admin` to:

- Create new blog posts
- Edit existing posts
- Delete posts
- Toggle publish status
- Mark posts as featured
- Manage SEO settings

### Creating a Post

1. Go to `/admin/posts/new`
2. Fill in the post details:
   - Title and excerpt
   - Content (in Markdown)
   - Author information
   - Categories and tags
   - SEO metadata
3. Toggle "Publish immediately" to make it live
4. Click "Create Post"

### Viewing Posts

- Homepage: `/` - Shows all published posts and featured posts
- Individual post: `/blog/[slug]` - View a single post with full content

## 🔧 API Endpoints

### Posts

- `GET /api/posts` - Get all posts
  - Query params: `published=true/false`, `search=query`
- `POST /api/posts` - Create a new post
- `GET /api/posts/[id]` - Get a single post
- `PUT /api/posts/[id]` - Update a post
- `DELETE /api/posts/[id]` - Delete a post

## 🎨 Customization

### Styling

Modify `tailwind.config.ts` to customize colors and theme:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
},
```

### Database Schema

Edit `prisma/schema.prisma` to add new fields or models, then run:

```bash
npx prisma db push
npx prisma generate
```

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean
- AWS
- Google Cloud

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | MongoDB connection string | Yes |
| `NEXT_PUBLIC_SITE_URL` | Your site's URL | Yes |

## 🧪 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Generate Prisma client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

## 📝 Features Roadmap

- [ ] User authentication and authorization
- [ ] Image upload functionality
- [ ] Comments system
- [ ] Search functionality
- [ ] RSS feed
- [ ] Sitemap generation
- [ ] Draft scheduling
- [ ] Post analytics dashboard
- [ ] Multi-language support
- [ ] Theme customization

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips

- Use Markdown features like headers, lists, code blocks, tables, and images
- Optimize your SEO metadata for better search engine visibility
- Organize posts with categories and tags for better discoverability
- Mark important posts as "Featured" to highlight them on the homepage
- Monitor post views to understand your content's performance

## 🐛 Troubleshooting

### Database Connection Issues

- Ensure your MongoDB connection string is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Verify your database credentials

### Build Errors

- Clear `.next` folder and rebuild
- Delete `node_modules` and reinstall dependencies
- Ensure all environment variables are set

### Prisma Issues

```bash
npx prisma generate
npx prisma db push
```

## 📞 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Check the documentation
- Review existing issues

---

Built with ❤️ using Next.js, MongoDB, and Prisma

