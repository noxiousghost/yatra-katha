import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import HeroGradient from '@/components/HeroGradient';
import Marquee from '@/components/Marquee';

export const metadata = {
  title: 'About',
  description: 'Learn more about me and my expertise',
};

const techStack = [
  'React', '✦', 'Next.js', '✦', 'TypeScript', '✦', 'Tailwind CSS', '✦', 
  'Node.js', '✦', 'PostgreSQL', '✦', 'Supabase', '✦', 'Framer Motion', '✦'
];

export default function About() {
  return (
    <div className="bg-[#161616] min-h-screen overflow-hidden">
      <HeroGradient />

      {/* ── Hero Section ────────────────────────────────── */}
      <section className="relative pt-40 pb-24 max-w-[1320px] mx-auto px-6">
        <ScrollReveal delay={0.05}>
          <span className="sec-label mb-8 block text-[#DDF160] opacity-100">
            About Me
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="font-display text-[clamp(3.5rem,9vw,7.5rem)] font-bold leading-[0.9] tracking-tight mb-12">
            <span className="text-white">Crafting Code,</span>
            <br />
            <span className="text-white/30">Designing</span>
            <span className="text-white"> Experiences.</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="max-w-2xl">
            <p className="text-white/60 text-xl md:text-2xl font-body leading-relaxed">
              I am a full-stack developer obsessed with the intersection of 
              <span className="text-white"> performance</span> and 
              <span className="text-white"> aesthetics</span>. 
              Turning complex problems into elegant digital solutions.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Marquee Tech Strip ───────────────────────────── */}
      <div className="py-10 border-y border-white/5 bg-white/[0.02]">
        <Marquee speed={35} className="opacity-20">
          {techStack.concat(techStack).map((item, i) => (
            <span
              key={`tech-${i}`}
              className="font-display text-2xl font-bold px-10 whitespace-nowrap text-white"
            >
              {item}
            </span>
          ))}
        </Marquee>
      </div>

      {/* ── Narrative Sections ──────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 py-32 space-y-32">
        {/* Who I Am */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
          <div className="lg:w-4/12">
            <ScrollReveal>
              <h2 className="font-display text-4xl font-bold text-white sticky top-32">
                Digital <br /><span className="text-white/30">Philosophy</span>
              </h2>
            </ScrollReveal>
          </div>
          <div className="lg:w-8/12">
            <ScrollReveal delay={0.1}>
              <div className="space-y-8">
                <p className="text-white/50 text-xl font-body leading-relaxed">
                  {`I don't just write code; I build environments. Every pixel and every function serves a purpose—to create a seamless, intuitive experience for the user. I believe that great design is invisible, and great code is maintainable.`}
                </p>
                <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                  <div>
                    <h4 className="text-white font-bold mb-4">User-Centric</h4>
                    <p className="text-white/40 text-sm leading-relaxed font-body">
                      Putting the user at the heart of every decision, ensuring accessibility and ease of use.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-4">Performance-First</h4>
                    <p className="text-white/40 text-sm leading-relaxed font-body">
                      Optimizing every asset and request to deliver lightning-fast experiences across all devices.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* My Journey */}
        <div className="flex flex-col lg:flex-row-reverse gap-16 lg:gap-32 items-start">
          <div className="lg:w-4/12">
            <ScrollReveal>
              <h2 className="font-display text-4xl font-bold text-white text-left lg:text-right sticky top-32">
                The <br /><span className="text-white/30">Journey</span>
              </h2>
            </ScrollReveal>
          </div>
          <div className="lg:w-8/12">
            <ScrollReveal delay={0.1}>
              <div className="space-y-12">
                {[
                  {
                    year: '2020 — Present',
                    role: 'Senior Full Stack Developer',
                    desc: 'Leading engineering efforts on high-scale React applications, mentoring junior developers, and architecting robust backend systems.'
                  },
                  {
                    year: '2018 — 2020',
                    role: 'Product Engineer',
                    desc: 'Bridging the gap between design and development, creating interactive prototypes and implementing complex UI systems.'
                  },
                  {
                    year: '2015 — 2018',
                    role: 'Freelance Developer',
                    desc: 'Working with startups to build MVPs from the ground up, focusing on rapid iteration and user feedback.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="group pb-10 border-b border-white/10">
                    <span className="text-[#DDF160] text-xs font-body tracking-widest uppercase mb-4 block">
                      {item.year}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white mb-4 group-hover:text-[#DDF160] transition-colors">
                      {item.role}
                    </h3>
                    <p className="text-white/40 font-body leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── CTA Section ─────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 py-40 text-center">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto space-y-12">
            <h2 className="font-display text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1.1] text-white">
              Ready to start your <br />
              <span className="text-white/30">next project?</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/contact" className="btn-arrow btn-arrow-accent text-lg px-12 py-5">
                <span>Start a Project</span>
                <span className="arrow-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
