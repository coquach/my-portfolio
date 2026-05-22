"use client";

import { motion } from 'motion/react';
import { Layers, Cpu, ShieldCheck, TerminalSquare } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend & Cross-Platform',
    icon: Layers,
    skills: [
      { name: 'TypeScript', url: 'https://www.typescriptlang.org' },
      { name: 'Next.js', url: 'https://nextjs.org' },
      { name: 'React', url: 'https://react.dev' },
      { name: 'React Native (Expo)', url: 'https://expo.dev' },
      { name: 'Tailwind CSS', url: 'https://tailwindcss.com' },
      { name: 'shadcn/ui', url: 'https://ui.shadcn.com' },
      { name: 'Turborepo', url: 'https://turbo.build' }
    ],
    description: 'Component-based UI, cross-platform mobile development, and monorepo architectures.',
  },
  {
    title: 'State & Data Flow',
    icon: Cpu,
    skills: [
      { name: 'REST APIs', url: 'https://restfulapi.net/' },
      { name: 'WebSocket', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket' },
      { name: 'Firebase Cloud Messaging', url: 'https://firebase.google.com/docs/cloud-messaging' },
      { name: 'API Service Layer', url: '#' },
      { name: 'Client-side Caching', url: '#' }
    ],
    description: 'Handling real-time synchronization, API-driven workflows, and efficient data caching.',
  },
  {
    title: 'Testing & DevOps',
    icon: ShieldCheck,
    skills: [
      { name: 'Jest', url: 'https://jestjs.io' },
      { name: 'Playwright', url: 'https://playwright.dev' },
      { name: 'API Mocking', url: '#' },
      { name: 'GitHub Actions', url: 'https://github.com/features/actions' },
      { name: 'Vercel', url: 'https://vercel.com' },
      { name: 'Docker basics', url: 'https://www.docker.com' }
    ],
    description: 'Enforcing code reliability through E2E tests, unit testing, and automated CI/CD pipelines.',
  },
  {
    title: 'Collaboration & Tools',
    icon: TerminalSquare,
    skills: [
      { name: 'Agile/Scrum', url: 'https://www.scrum.org/' },
      { name: 'Git', url: 'https://git-scm.com' },
      { name: 'Jira / Trello', url: 'https://www.atlassian.com/software/jira' },
      { name: 'Postman', url: 'https://www.postman.com/' },
      { name: 'Swagger', url: 'https://swagger.io/' },
      { name: 'Figma', url: 'https://www.figma.com' }
    ],
    description: 'Working in cross-functional product teams using standard agile methodologies.',
  }
];

export function Skills() {
  return (
    <section id="features" className="py-32 relative border-t border-white/5 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Engineering Stack</h2>
          <h3 className="text-3xl md:text-5xl font-display font-medium text-white mb-6">A Curated Toolchain.</h3>
          <p className="text-zinc-400 text-lg max-w-2xl font-light">Technologies chosen for performance, scalability, and maintainability.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 bg-[#0a0a0a] group"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <category.icon className="w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
                  <h3 className="text-xl font-medium text-white">{category.title}</h3>
                </div>
                <p className="text-base text-zinc-400 mb-8 font-light leading-relaxed">{category.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map(skill => (
                  <a 
                    key={skill.name} 
                    href={skill.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-white/5 text-zinc-300 rounded-none text-xs font-mono border border-white/5 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {skill.name}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
