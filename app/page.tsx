import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts } from '@/lib/posts';
import HeroGradient from '@/components/HeroGradient';

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="bg-black min-h-screen">
      <HeroGradient />

      <main className="relative max-w-6xl mx-auto px-4 pt-32">
        <section className="min-h-screen flex flex-col items-center justify-center mb-20">
          <div className="text-center space-y-8 animate-fade-in">
            <div className="inline-block">
              <h1 className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent leading-tight">
                {`Hello, I'm a Developer`}
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Building beautiful, performant web experiences with modern technologies
            </p>

            <div className="flex gap-6 justify-center pt-8">
              <Link
                href="/blog"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-white to-gray-300 text-black font-bold transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-white/20"
              >
                Read My Blog
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full border-2 border-white text-white font-bold transition-all duration-300 hover:bg-white hover:text-black hover:scale-110"
              >
                Get in Touch
              </Link>
            </div>

            <div className="pt-16 text-gray-500 animate-bounce">
              <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        <section className="py-20 mb-20">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-white">Latest Articles</h2>
            <Link
              href="/blog"
              className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              View all <span className="text-xl">→</span>
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="group bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-white/10 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <time className="text-sm text-gray-500">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                  <h3 className="text-xl font-bold text-white mt-3 mb-3 group-hover:text-gray-300 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{post.excerpt}</p>
                  <div className="mt-4 text-white font-medium flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    Read more <span>→</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="py-20 mb-20">
          <div className="bg-gradient-to-br from-gray-900 via-gray-950 to-black border border-gray-800 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Building the Web, One Project at a Time
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              I specialize in creating responsive, performant web applications using modern JavaScript frameworks and design principles.
            </p>
            <Link
              href="/about"
              className="inline-block px-6 py-3 rounded-full border-2 border-white text-white font-medium hover:bg-white hover:text-black transition-all duration-300 hover:scale-105"
            >
              Learn More About Me
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
