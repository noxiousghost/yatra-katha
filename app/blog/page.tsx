import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
  title: 'Blog',
  description: 'Thoughts, stories, and ideas about web development.',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="bg-[#161616] min-h-screen">
      {/* ── Page Hero ───────────────────────────────────── */}
      <header className="max-w-[1320px] mx-auto px-6 pt-40 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end gap-8">
          <div className="lg:w-2/12">
            <span className="sec-label pt-2 block">Our Blog</span>
          </div>
          <div className="lg:w-10/12">
            <ScrollReveal>
              <h1 className="font-display text-[clamp(2.5rem,8vw,5rem)] font-bold leading-[0.95] text-white">
                Writing about design, code
                <br />
                <span className="text-white/30">
                  and everything in between.
                </span>
              </h1>
            </ScrollReveal>
          </div>
        </div>
      </header>

      <div className="border-t border-white/10" />

      {/* ── Posts + Sidebar ─────────────────────────────── */}
      <div className="max-w-[1320px] mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main posts — 8 cols */}
          <main className="lg:w-8/12">
            {posts.length === 0 && (
              <p className="text-white/40 py-16">
                No posts yet — add markdown files to <code>content/posts/</code>
              </p>
            )}

            {posts.map((post, index) => {
              const date = new Date(post.date);
              const day = date.toLocaleDateString('en-US', { day: '2-digit' });
              const month = date
                .toLocaleDateString('en-US', { month: 'short' })
                .toUpperCase();

              return (
                <ScrollReveal
                  key={post.slug}
                  delay={index * 0.08}
                  className="mb-20"
                >
                  <article className="group">
                    <Link href={`/blog/${post.slug}`}>
                      <div className="blog-img-wrap h-[420px] mb-6 bg-[#1c1c1c]">
                        <div className="w-full h-full bg-gradient-to-br from-[#1c1c1c] via-[#222] to-[#252525] flex items-center justify-center">
                          <span className="font-display text-[8rem] font-bold text-white/[0.04]">
                            {post.title.charAt(0)}
                          </span>
                        </div>
                        <div className="date-badge">
                          <span className="day">{day}</span>
                          <span className="month">{month}</span>
                        </div>
                      </div>
                    </Link>

                    <div className="flex items-center gap-4 text-xs text-white/40 uppercase tracking-widest mb-4 font-body">
                      <span className="text-[#DDF160]/70">·</span>
                      <span>{post.tags?.[0] || 'Development'}</span>
                      <span className="opacity-40">·</span>
                      <span>By {post.author || 'Author'}</span>
                    </div>

                    <h2 className="font-display text-3xl font-bold text-white group-hover:text-[#DDF160] transition-colors duration-300 leading-tight mb-3">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    {post.excerpt && (
                      <p className="text-white/50 font-body leading-relaxed text-lg">
                        {post.excerpt}
                      </p>
                    )}
                  </article>
                </ScrollReveal>
              );
            })}
          </main>

          {/* Sidebar — 4 cols */}
          <aside className="lg:w-4/12">
            <ScrollReveal delay={0.15}>
              <div className="sticky top-28 space-y-10">
                {/* Search */}
                <div>
                  <h6 className="sec-label mb-4">Search</h6>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search posts…"
                      className="w-full bg-[#1c1c1c] border border-white/10 rounded-xl px-5 py-3 text-white placeholder-white/30 text-sm font-body outline-none focus:border-[#DDF160]/40 transition-colors"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 text-lg">
                      ⌕
                    </span>
                  </div>
                </div>

                {/* Recent posts */}
                <div>
                  <h6 className="sec-label mb-6">Recent Posts</h6>
                  <div className="space-y-5">
                    {posts.slice(0, 4).map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex items-start gap-3 text-white/60 hover:text-white transition-colors"
                      >
                        <span className="text-[#DDF160] mt-1 text-xs shrink-0">
                          →
                        </span>
                        <span className="font-body text-sm leading-snug group-hover:text-[#DDF160] transition-colors">
                          {post.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h6 className="sec-label mb-4">Tags</h6>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'React',
                      'TypeScript',
                      'Next.js',
                      'CSS',
                      'Design',
                      'Web Dev',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 text-xs font-body text-white/50 border border-white/10 rounded-full hover:border-[#DDF160]/40 hover:text-[#DDF160] cursor-pointer transition-all"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
