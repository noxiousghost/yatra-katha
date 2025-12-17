import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="bg-black min-h-screen pt-32">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <header className="mb-16 text-center">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent mb-4">
            Blog
          </h1>
          <p className="text-xl text-gray-400">
            Thoughts, stories, and ideas about web development
          </p>
        </header>

        <div className="space-y-6">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className="group bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-lg p-8 hover:border-gray-700 transition-all duration-300 hover:shadow-lg hover:shadow-white/10 transform hover:translate-x-2 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  {post.author && (
                    <>
                      <span>•</span>
                      <span>{post.author}</span>
                    </>
                  )}
                </div>
                <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-gray-300 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="mt-4 text-gray-300 font-medium flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Read more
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
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-400">
              No posts yet. Start by adding markdown files to the content/posts directory.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
