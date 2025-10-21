import Link from "next/link";
import { format } from "date-fns";

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string | null;
  publishedAt: Date | null;
  author: string;
  categories: string[];
  tags: string[];
  views: number;
}

interface BlogCardProps {
  post: Post;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <article
        className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col ${
          featured ? "border-2 border-primary-500" : ""
        }`}
      >
        {post.coverImage && (
          <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-4xl font-bold opacity-20">
                {post.title.charAt(0)}
              </span>
            </div>
          </div>
        )}
        <div className="p-6 flex flex-col flex-grow">
          {featured && (
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-xs font-semibold rounded-full mb-3 w-fit">
              Featured
            </span>
          )}
          <div className="flex flex-wrap gap-2 mb-3">
            {post.categories.slice(0, 2).map((category) => (
              <span
                key={category}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
              >
                {category}
              </span>
            ))}
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {post.title}
          </h3>
          <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
            <span className="font-medium">{post.author}</span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                {post.views}
              </span>
              {post.publishedAt && (
                <time>{format(new Date(post.publishedAt), "MMM d, yyyy")}</time>
              )}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

