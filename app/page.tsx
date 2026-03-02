import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import HeroGradient from '@/components/HeroGradient';
import ScrollReveal from '@/components/ScrollReveal';
import Marquee from '@/components/Marquee';

const marqueeItems = [
  'Writing',
  '✦',
  'Code',
  '✦',
  'Design',
  '✦',
  'Ideas',
  '✦',
  'Development',
  '✦',
  'React',
  '✦',
  'Next.js',
  '✦',
  'TypeScript',
  '✦',
];

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="bg-[#161616] min-h-screen">
      <HeroGradient />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center max-w-[1320px] mx-auto px-6 pt-28 pb-20">
        <ScrollReveal delay={0.05}>
          <span className="sec-label mb-8 block">
            Personal Blog &amp; Portfolio
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="font-display text-[clamp(3.5rem,10vw,8rem)] font-bold leading-[0.95] tracking-tight mb-8">
            <span className="text-white/40">Hi, I&apos;m a</span>
            <br />
            <span className="text-white">Developer</span>
            <br />
            <span className="text-[#DDF160]">&amp; Writer.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mt-6">
            <p className="text-white/60 text-lg leading-relaxed max-w-sm font-body">
              Building beautiful web experiences and sharing what I learn along
              the way.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/blog" className="btn-arrow btn-arrow-accent">
                <span>Read Blog</span>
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
              <Link href="/about" className="btn-arrow">
                <span>About Me</span>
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
        </ScrollReveal>

        <div className="absolute bottom-10 left-6 flex items-center gap-3 text-white/30 text-xs tracking-widest uppercase">
          <div className="w-8 h-px bg-white/20" />
          Scroll
        </div>
      </section>

      {/* ── Marquee Strip ────────────────────────────────── */}
      <div className="bord-bottom border-t border-white/10 py-6 overflow-hidden">
        <Marquee speed={28} className="opacity-30">
          {marqueeItems.map((item, i) => (
            <span
              key={`marquee-${item}-${i}`}
              className="font-display text-lg font-medium px-8 whitespace-nowrap text-white"
            >
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      {/* ── Latest Posts ─────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 py-32">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-16 pb-6 bord-bottom">
            <div>
              <span className="sec-label mb-3 block">Latest Writing</span>
              <h2 className="font-display text-[clamp(2rem,6vw,4rem)] font-bold text-white leading-tight">
                <span className="text-white/40">Recent</span> Articles
              </h2>
            </div>
            <Link href="/blog" className="btn-arrow hidden sm:inline-flex">
              <span>View All</span>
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
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => {
            const date = new Date(post.date);
            const day = date.toLocaleDateString('en-US', { day: '2-digit' });
            const month = date
              .toLocaleDateString('en-US', { month: 'short' })
              .toUpperCase();

            return (
              <ScrollReveal key={post.slug} delay={index * 0.1}>
                <article className="group">
                  <Link href={`/blog/${post.slug}`}>
                    <div className="blog-img-wrap h-[280px] mb-5 bg-[#1c1c1c]">
                      <div className="w-full h-full bg-gradient-to-br from-[#1c1c1c] to-[#252525] flex items-center justify-center">
                        <span className="font-display text-6xl font-bold text-white/5">
                          {post.title.charAt(0)}
                        </span>
                      </div>
                      <div className="date-badge">
                        <span className="day">{day}</span>
                        <span className="month">{month}</span>
                      </div>
                    </div>
                  </Link>

                  <div className="flex items-center gap-4 text-xs text-white/40 mb-3 font-body uppercase tracking-wide">
                    <span>{post.author || 'Author'}</span>
                    <span>·</span>
                    <span>{post.tags?.[0] || 'Dev'}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white leading-tight group-hover:text-[#DDF160] transition-colors duration-300">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {posts.length === 0 && (
          <p className="text-white/40 text-center py-20">
            No posts yet — add markdown files to <code>content/posts/</code>
          </p>
        )}
      </section>

      {/* ── CTA Footer Strip ─────────────────────────────── */}
      <section className="border-t border-white/10 max-w-[1320px] mx-auto px-6 py-24">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight">
              <span className="text-white/40">Got something</span>
              <br />
              to discuss?
            </h2>
            <Link
              href="/contact"
              className="btn-arrow btn-arrow-accent text-base shrink-0"
            >
              <span>Get In Touch</span>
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
        </ScrollReveal>
      </section>
    </div>
  );
}
