import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const samplePosts = [
  {
    title: "Getting Started with Next.js and MongoDB",
    slug: "getting-started-nextjs-mongodb",
    excerpt:
      "Learn how to build a modern web application using Next.js and MongoDB. This comprehensive guide covers everything from setup to deployment.",
    content: `# Getting Started with Next.js and MongoDB

Next.js is a powerful React framework that makes building web applications a breeze. Combined with MongoDB, you have a scalable and flexible full-stack solution.

## Why Next.js?

- **Server-Side Rendering**: Improved SEO and performance
- **API Routes**: Build your backend alongside your frontend
- **File-based Routing**: Intuitive and easy to understand
- **Optimized Performance**: Automatic code splitting and optimization

## Why MongoDB?

MongoDB is a NoSQL database that offers:

- **Flexible Schema**: Adapt to changing requirements
- **Scalability**: Handle growing data needs
- **Rich Query Language**: Powerful data retrieval
- **Cloud-Ready**: Easy deployment with MongoDB Atlas

## Getting Started

\`\`\`bash
# Install dependencies
npm install next react react-dom mongodb

# Create a new Next.js app
npx create-next-app@latest my-app
\`\`\`

## Connecting to MongoDB

\`\`\`javascript
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
\`\`\`

## Conclusion

Next.js and MongoDB together provide a powerful stack for building modern web applications. Happy coding!`,
    published: true,
    featured: true,
    metaTitle: "Next.js and MongoDB Tutorial - Complete Guide",
    metaDescription:
      "Complete guide to building web applications with Next.js and MongoDB. Learn setup, best practices, and deployment.",
    metaKeywords: ["nextjs", "mongodb", "tutorial", "web development"],
    author: "Tech Writer",
    authorEmail: "writer@example.com",
    categories: ["Tutorial", "Web Development"],
    tags: ["nextjs", "mongodb", "react", "javascript"],
  },
  {
    title: "Mastering TypeScript for Modern Web Development",
    slug: "mastering-typescript-web-development",
    excerpt:
      "TypeScript adds powerful type safety to JavaScript. Discover how to leverage TypeScript for building robust web applications.",
    content: `# Mastering TypeScript for Modern Web Development

TypeScript has become an essential tool for modern web development. It adds static typing to JavaScript, catching errors before runtime.

## Key Benefits

1. **Type Safety**: Catch errors during development
2. **Better IDE Support**: Improved autocomplete and refactoring
3. **Enhanced Documentation**: Types serve as documentation
4. **Easier Refactoring**: Rename and restructure with confidence

## Basic Types

\`\`\`typescript
// Primitives
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;

// Arrays
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ["a", "b", "c"];

// Objects
interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: "John Doe",
  email: "john@example.com"
};
\`\`\`

## Advanced Features

### Generics

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

### Union Types

\`\`\`typescript
type Status = "pending" | "success" | "error";
\`\`\`

## Conclusion

TypeScript makes JavaScript development more reliable and maintainable. Start using it in your next project!`,
    published: true,
    featured: true,
    metaTitle: "TypeScript Tutorial - Master Modern Web Development",
    metaDescription:
      "Learn TypeScript for modern web development. Complete guide with examples, best practices, and advanced features.",
    metaKeywords: ["typescript", "javascript", "web development", "programming"],
    author: "Tech Writer",
    authorEmail: "writer@example.com",
    categories: ["Tutorial", "Programming"],
    tags: ["typescript", "javascript", "coding", "web"],
  },
  {
    title: "Building RESTful APIs with Prisma and Next.js",
    slug: "building-restful-apis-prisma-nextjs",
    excerpt:
      "Create powerful and type-safe APIs using Prisma ORM and Next.js API routes. A complete guide to modern backend development.",
    content: `# Building RESTful APIs with Prisma and Next.js

Prisma is a next-generation ORM that makes database access easy and type-safe. Combined with Next.js API routes, you can build powerful backends quickly.

## What is Prisma?

Prisma is an open-source ORM that includes:

- **Prisma Client**: Auto-generated query builder
- **Prisma Migrate**: Database migration system
- **Prisma Studio**: GUI to view and edit data

## Setting Up Prisma

\`\`\`bash
npm install prisma @prisma/client
npx prisma init
\`\`\`

## Defining Your Schema

\`\`\`prisma
model Post {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  title     String
  content   String
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String   @db.ObjectId
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model User {
  id    String @id @default(auto()) @map("_id") @db.ObjectId
  email String @unique
  name  String
  posts Post[]
}
\`\`\`

## Creating API Routes

\`\`\`typescript
// app/api/posts/route.ts
import { prisma } from '@/lib/prisma';

export async function GET() {
  const posts = await prisma.post.findMany();
  return Response.json(posts);
}

export async function POST(request: Request) {
  const data = await request.json();
  const post = await prisma.post.create({ data });
  return Response.json(post);
}
\`\`\`

## Best Practices

- Use TypeScript for type safety
- Implement proper error handling
- Validate input data
- Use middleware for authentication
- Cache frequently accessed data

## Conclusion

Prisma and Next.js provide a powerful combination for building modern APIs. The type safety and developer experience are unmatched!`,
    published: true,
    featured: false,
    metaTitle: "Prisma and Next.js API Tutorial",
    metaDescription:
      "Learn to build RESTful APIs with Prisma ORM and Next.js. Complete guide with examples and best practices.",
    metaKeywords: ["prisma", "nextjs", "api", "rest", "orm"],
    author: "Backend Dev",
    authorEmail: "backend@example.com",
    categories: ["Backend", "Tutorial"],
    tags: ["prisma", "nextjs", "api", "database"],
  },
  {
    title: "Tailwind CSS: Utility-First Styling That Actually Works",
    slug: "tailwind-css-utility-first-styling",
    excerpt:
      "Discover why Tailwind CSS has revolutionized the way we style web applications. Learn the utility-first approach to CSS.",
    content: `# Tailwind CSS: Utility-First Styling That Actually Works

Tailwind CSS is a utility-first CSS framework that has changed how developers approach styling. Instead of writing custom CSS, you compose designs using utility classes.

## Why Tailwind?

### Traditional CSS Problems

- CSS files grow indefinitely
- Naming things is hard
- Unused styles accumulate
- Difficult to maintain

### Tailwind Solutions

- **Utility Classes**: Small, single-purpose classes
- **No Naming**: No need to invent class names
- **Tree-shaking**: Unused styles are removed
- **Consistency**: Design system built-in

## Basic Usage

\`\`\`html
<!-- Traditional CSS -->
<div class="custom-card">
  <h2 class="card-title">Title</h2>
  <p class="card-text">Content</p>
</div>

<!-- Tailwind CSS -->
<div class="bg-white rounded-lg shadow-md p-6">
  <h2 class="text-2xl font-bold mb-4">Title</h2>
  <p class="text-gray-600">Content</p>
</div>
\`\`\`

## Common Utilities

- **Spacing**: \`p-4\`, \`m-2\`, \`px-6\`, \`mt-8\`
- **Colors**: \`bg-blue-500\`, \`text-white\`, \`border-gray-300\`
- **Typography**: \`text-xl\`, \`font-bold\`, \`leading-relaxed\`
- **Flexbox**: \`flex\`, \`items-center\`, \`justify-between\`
- **Grid**: \`grid\`, \`grid-cols-3\`, \`gap-4\`

## Responsive Design

\`\`\`html
<div class="text-sm md:text-base lg:text-lg">
  Responsive text size
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Responsive grid -->
</div>
\`\`\`

## Customization

Tailwind is fully customizable via \`tailwind.config.js\`:

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: '#ff0000',
      },
      spacing: {
        '128': '32rem',
      },
    },
  },
}
\`\`\`

## Conclusion

Tailwind CSS makes styling faster, more consistent, and easier to maintain. Give it a try in your next project!`,
    published: true,
    featured: false,
    metaTitle: "Tailwind CSS Tutorial - Utility-First CSS",
    metaDescription:
      "Complete guide to Tailwind CSS. Learn utility-first styling, responsive design, and customization.",
    metaKeywords: ["tailwind", "css", "styling", "web design"],
    author: "Design Expert",
    authorEmail: "design@example.com",
    categories: ["Design", "Tutorial"],
    tags: ["tailwind", "css", "design", "frontend"],
  },
  {
    title: "SEO Best Practices for Modern Web Applications",
    slug: "seo-best-practices-modern-web-apps",
    excerpt:
      "Optimize your web application for search engines. Learn essential SEO techniques for better visibility and traffic.",
    content: `# SEO Best Practices for Modern Web Applications

Search Engine Optimization (SEO) is crucial for web applications. Here's how to ensure your site ranks well and attracts organic traffic.

## Meta Tags

Every page should have proper meta tags:

\`\`\`html
<meta name="description" content="Your page description" />
<meta name="keywords" content="keyword1, keyword2" />
<meta property="og:title" content="Page Title" />
<meta property="og:description" content="Description" />
<meta name="twitter:card" content="summary_large_image" />
\`\`\`

## Structured Data

Use JSON-LD for structured data:

\`\`\`json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Article Title",
  "author": {
    "@type": "Person",
    "name": "Author Name"
  },
  "datePublished": "2024-01-01"
}
\`\`\`

## Performance

Google considers page speed in rankings:

- Optimize images
- Minimize JavaScript
- Use CDN
- Enable caching
- Implement lazy loading

## Content Quality

- Write valuable, original content
- Use proper heading hierarchy (H1, H2, H3)
- Include relevant keywords naturally
- Add internal links
- Update content regularly

## Technical SEO

### Sitemap

Create an XML sitemap:

\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <lastmod>2024-01-01</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
\`\`\`

### Robots.txt

\`\`\`
User-agent: *
Allow: /
Disallow: /admin/

Sitemap: https://example.com/sitemap.xml
\`\`\`

## Mobile Optimization

- Responsive design
- Mobile-friendly navigation
- Touch-friendly buttons
- Fast mobile loading

## Conclusion

SEO is an ongoing process. Implement these best practices, monitor your rankings, and continually optimize!`,
    published: true,
    featured: false,
    metaTitle: "SEO Best Practices Guide 2024",
    metaDescription:
      "Master SEO for modern web applications. Complete guide to meta tags, performance, and ranking strategies.",
    metaKeywords: ["seo", "optimization", "web development", "ranking"],
    author: "SEO Specialist",
    authorEmail: "seo@example.com",
    categories: ["SEO", "Marketing"],
    tags: ["seo", "optimization", "marketing", "web"],
  },
];

async function main() {
  console.log("🌱 Starting database seeding...");

  // Clear existing posts
  await prisma.post.deleteMany();
  console.log("🗑️  Cleared existing posts");

  // Create sample posts
  for (const post of samplePosts) {
    const created = await prisma.post.create({
      data: {
        ...post,
        publishedAt: post.published ? new Date() : null,
      },
    });
    console.log(`✅ Created post: ${created.title}`);
  }

  console.log("🎉 Database seeding completed!");
  console.log(`📊 Created ${samplePosts.length} sample posts`);
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

