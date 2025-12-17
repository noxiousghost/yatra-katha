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
    <div className="bg-black min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent mb-8 animate-fade-in">
          About Me
        </h1>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="md:col-span-2 space-y-6">
            <section className="animate-fade-in" style={{ animationDelay: '100ms' }}>
              <h2 className="text-2xl font-bold text-white mb-4">Who I Am</h2>
              <p className="text-gray-400 leading-relaxed">
                {`I'm a passionate full-stack developer with a focus on creating beautiful, performant web applications.`}
                With experience in modern web technologies and a keen eye for user experience, I transform ideas into
                interactive digital products.
              </p>
            </section>

            <section className="animate-fade-in" style={{ animationDelay: '200ms' }}>
              <h2 className="text-2xl font-bold text-white mb-4">My Journey</h2>
              <p className="text-gray-400 leading-relaxed">
                {`Started as a self-taught developer, I've grown into a proficient full-stack engineer. Over the years,
                I've worked on diverse projects ranging from small startups to larger applications, constantly learning`}
                and adapting to new technologies and best practices.
              </p>
            </section>

            <section className="animate-fade-in" style={{ animationDelay: '300ms' }}>
              <h2 className="text-2xl font-bold text-white mb-4">What I Do</h2>
              <p className="text-gray-400 leading-relaxed">
                I specialize in building responsive, accessible web applications with a focus on performance and user
                experience. From design to deployment, I handle all aspects of web development to deliver complete solutions.
              </p>
            </section>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-lg p-6 h-fit animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h3 className="text-xl font-bold text-white mb-4">Quick Facts</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-white mt-1">•</span>
                <span>Based in a distributed manner</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white mt-1">•</span>
                <span>5+ years of development experience</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white mt-1">•</span>
                <span>Full-stack web development specialist</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white mt-1">•</span>
                <span>Always learning and exploring new tech</span>
              </li>
            </ul>
          </div>
        </div>

        <section className="mb-16 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <h2 className="text-3xl font-bold text-white mb-8">Skills & Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skillGroup, index) => (
              <div
                key={skillGroup.category}
                className="bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-all duration-300 hover:shadow-lg hover:shadow-white/10"
                style={{ animationDelay: `${500 + index * 100}ms` }}
              >
                <h3 className="text-xl font-bold text-white mb-4">{skillGroup.category}</h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill) => (
                    <li key={skill} className="text-gray-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-gray-900 via-gray-950 to-black border border-gray-800 rounded-2xl p-12 text-center animate-fade-in" style={{ animationDelay: '800ms' }}>
          <h2 className="text-3xl font-bold text-white mb-4">{`Let's Work Together`}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            {`I'm always interested in hearing about new projects and opportunities. Feel free to reach out if you'd like to collaborate.`}
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-all duration-300 hover:scale-110"
          >
            Get in Touch
          </a>
        </section>
      </div>
    </div>
  );
}
