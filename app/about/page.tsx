import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
  title: 'About',
  description: 'Learn more about me and my expertise',
};

export default function About() {
  const skills = [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Supabase'] },
    { category: 'Tools', items: ['Git', 'Docker', 'Vite', 'ESLint'] },
  ];

  return (
    <div className="bg-[#161616] min-h-screen">
      {/* ── Header ──────────────────────────────────────── */}
      <header className="max-w-[1320px] mx-auto px-6 pt-40 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end gap-8">
          <div className="lg:w-2/12">
            <span className="sec-label pt-2 block">About Me</span>
          </div>
          <div className="lg:w-10/12">
            <ScrollReveal>
              <h1 className="font-display text-[clamp(2.5rem,8vw,5rem)] font-bold leading-[0.95] text-white">
                Building digital experiences
                <br />
                <span className="text-white/30">
                  with purpose and precision.
                </span>
              </h1>
            </ScrollReveal>
          </div>
        </div>
      </header>

      <div className="border-t border-white/10" />

      {/* ── Content ─────────────────────────────────────── */}
      <div className="max-w-[1320px] mx-auto px-6 py-24">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-8/12 space-y-20">
            <ScrollReveal delay={0.1}>
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h2 className="font-display text-3xl font-bold text-white leading-tight">
                    Who I Am
                  </h2>
                  <p className="text-white/50 font-body leading-relaxed text-lg">
                    {`I'm a passionate full-stack developer with a focus on creating beautiful, performant web applications. With experience in modern web technologies and a keen eye for user experience, I transform ideas into interactive digital products.`}
                  </p>
                </div>
                <div className="space-y-6">
                  <h2 className="font-display text-3xl font-bold text-white leading-tight">
                    My Journey
                  </h2>
                  <p className="text-white/50 font-body leading-relaxed text-lg">
                    {`Started as a self-taught developer, I've grown into a proficient full-stack engineer. Over the years, I've worked on diverse projects ranging from small startups to larger applications, constantly learning and adapting.`}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-[#1c1c1c] rounded-[40px] p-12 border border-white/5">
                <h2 className="font-display text-4xl font-bold text-white mb-12">
                  Skills & Expertise
                </h2>
                <div className="grid md:grid-cols-3 gap-12">
                  {skills.map((skillGroup) => (
                    <div key={skillGroup.category} className="space-y-6">
                      <h3 className="sec-label text-[#DDF160] opacity-100">
                        {skillGroup.category}
                      </h3>
                      <ul className="space-y-3">
                        {skillGroup.items.map((skill) => (
                          <li key={skill} className="text-white/70 font-body flex items-center gap-3">
                            <span className="w-1.5 h-1.5 bg-[#DDF160]/40 rounded-full" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <aside className="lg:w-4/12">
            <ScrollReveal delay={0.3}>
              <div className="sticky top-28 space-y-10">
                <div className="bg-[#1c1c1c] rounded-3xl p-8 border border-white/5">
                  <h6 className="sec-label mb-6 text-white">Quick Facts</h6>
                  <ul className="space-y-5">
                    {[
                      'Based in a distributed manner',
                      '5+ years of experience',
                      'Full-stack specialist',
                      'Tech explorer',
                    ].map((fact) => (
                      <li key={fact} className="flex items-start gap-4 text-white/50 font-body text-sm">
                        <span className="text-[#DDF160] mt-1">→</span>
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#DDF160] rounded-3xl p-8 text-[#161616]">
                  <h3 className="font-display text-2xl font-bold mb-4">
                    Let&apos;s Work Together
                  </h3>
                  <p className="font-body text-sm mb-8 opacity-80 leading-relaxed">
                    Always interested in hearing about new projects and opportunities.
                  </p>
                  <a href="/contact" className="btn-arrow w-full justify-between !border-[#161616]/20 !text-[#161616] hover:!bg-[#161616] hover:!text-white">
                    <span>Get in Touch</span>
                    <span className="arrow-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 11.5H17M17 11.5L12.5 7M17 11.5L12.5 16" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
