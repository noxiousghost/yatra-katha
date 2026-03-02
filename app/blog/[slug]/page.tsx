import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getPostSlugs } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import ScrollReveal from '@/components/ScrollReveal';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  try {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    return { title: post.title, description: post.excerpt };
  } catch {
    return { title: 'Post Not Found' };
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  let post: ReturnType<typeof getPostBySlug>;

  try {
    const { slug } = await params;
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  const date = new Date(post!.date);
  const formattedDate = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const day = date.toLocaleDateString('en-US', { day: '2-digit' });
  const month = date
    .toLocaleDateString('en-US', { month: 'short' })
    .toUpperCase();

  return (
    <div className="bg-[#161616] min-h-screen">
      {/* ── Page Header ─────────────────────────────────── */}
      <header className="max-w-[1320px] mx-auto px-6 pt-40 pb-0">
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 mb-14">
          <div className="lg:w-2/12">
            <ScrollReveal delay={0.05}>
              <span className="inline-block border border-white/20 rounded-full px-4 py-1.5 text-xs font-body uppercase tracking-widest text-white/60 mt-1">
                {post!.tags?.[0] || 'Article'}
              </span>
            </ScrollReveal>
          </div>

          <div className="lg:w-10/12">
            <ScrollReveal delay={0.1}>
              <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[0.95] text-white mb-10">
                {post!.title}
              </h1>

              <div className="flex flex-wrap items-center gap-10 pb-10 bord-bottom">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#DDF160] flex items-center justify-center shrink-0">
                    <span className="font-display font-bold text-[#161616] text-lg">
                      {(post!.author || 'A').charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-white/40 text-xs font-body uppercase tracking-widest mb-0.5">
                      Author
                    </span>
                    <span className="font-display font-semibold text-white text-lg">
                      {post!.author || 'Author'}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="block text-white/40 text-xs font-body uppercase tracking-widest mb-0.5">
                    Published
                  </span>
                  <span className="font-display font-semibold text-white text-lg">
                    {formattedDate}
                  </span>
                </div>

                <Link
                  href="/blog"
                  className="ml-auto flex items-center gap-2 text-sm text-white/40 hover:text-[#DDF160] transition-colors font-body"
                >
                  <svg
                    className="w-4 h-4 rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16"
                    />
                  </svg>
                  All posts
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </header>

      {/* ── Hero Image (pill shape) ──────────────────────── */}
      <ScrollReveal delay={0.15}>
        <div className="max-w-[1320px] mx-auto px-6 mb-20">
          <div className="overflow-hidden rounded-[60px] h-[420px] md:h-[560px] bg-[#1c1c1c] relative">
            <div className="w-full h-full bg-gradient-to-br from-[#1c1c1c] via-[#202020] to-[#252525] flex items-center justify-center">
              <span className="font-display text-[12rem] font-bold text-white/[0.03] leading-none block">
                {post!.title.charAt(0)}
              </span>
            </div>
            <div className="absolute bottom-8 right-8 date-badge scale-125 origin-bottom-right">
              <span className="day">{day}</span>
              <span className="month">{month}</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ── Article Body ────────────────────────────────── */}
      <ScrollReveal delay={0.2}>
        <div className="max-w-[1320px] mx-auto px-6 mb-20">
          <div className="lg:w-8/12 lg:mx-auto">
            <div
              className="prose-mivon
                prose prose-invert prose-lg max-w-none
                prose-p:text-white/60 prose-p:font-body prose-p:leading-relaxed prose-p:text-[1.1rem]
                prose-h2:font-display prose-h2:text-white prose-h2:font-bold prose-h2:text-3xl prose-h2:mt-14 prose-h2:mb-5
                prose-h3:font-display prose-h3:text-white prose-h3:font-semibold prose-h3:mt-10 prose-h3:mb-4
                prose-a:text-[#DDF160] prose-a:no-underline hover:prose-a:underline
                prose-strong:text-white prose-strong:font-semibold
                prose-code:text-[#DDF160] prose-code:bg-white/5 prose-code:px-2 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                prose-pre:bg-[#1c1c1c] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-2xl
                prose-blockquote:border-l-4 prose-blockquote:border-[#DDF160] prose-blockquote:text-white/60 prose-blockquote:bg-white/[0.02] prose-blockquote:rounded-r-xl prose-blockquote:py-2
                prose-li:text-white/60 prose-li:font-body
                prose-hr:border-white/10
                prose-img:rounded-2xl
              "
            >
              <MDXRemote source={post!.content} />
            </div>

            {/* Tags + Share */}
            <div className="flex flex-wrap items-center justify-between gap-6 mt-16 pt-10 bord-bottom">
              <div className="flex items-center gap-3">
                <span className="text-white/30 text-sm font-body">Tags:</span>
                {(post!.tags || ['Blog']).map((tag: string) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 text-xs font-body border border-white/10 rounded-full text-white/50 hover:border-[#DDF160]/40 hover:text-[#DDF160] transition-all cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3 text-white/30 text-sm font-body">
                <span>Share:</span>
                <a
                  href="#"
                  className="hover:text-[#DDF160] transition-colors"
                  aria-label="Twitter"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631Z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="hover:text-[#DDF160] transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="mt-16">
              <Link href="/blog" className="btn-arrow">
                <span>← Back to Blog</span>
                <span className="arrow-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
