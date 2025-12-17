import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getPostSlugs } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  try {
    const { slug } = await params;
    const post = await getPostBySlug(slug);
    return {
      title: post.title,
      description: post.excerpt,
    };
  } catch {
    return {
      title: 'Post Not Found',
    };
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  let post;
  try {
    const { slug } = await params;
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <div className="bg-black min-h-screen pt-32">
      <article className="max-w-3xl mx-auto px-4 py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Blog
        </Link>

        <header className="mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-gray-500">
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
        </header>

        <div
          className="prose prose-invert prose-lg max-w-none
          prose-p:text-gray-300
          prose-h2:text-white prose-h2:mt-8 prose-h2:mb-4
          prose-h3:text-white prose-h3:mt-6 prose-h3:mb-3
          prose-a:text-gray-300 prose-a:no-underline hover:prose-a:text-white
          prose-strong:text-white
          prose-code:text-gray-300 prose-code:bg-gray-900 prose-code:px-2 prose-code:py-1 prose-code:rounded
          prose-pre:bg-gray-900 prose-pre:border prose-pre:border-gray-800
          prose-blockquote:border-l-4 prose-blockquote:border-gray-700 prose-blockquote:text-gray-400
          prose-li:text-gray-300
        "
        >
          <MDXRemote source={post.content} />
        </div>
      </article>
    </div>
  );
}
