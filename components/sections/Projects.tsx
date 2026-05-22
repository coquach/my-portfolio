"use client";

import { motion } from 'motion/react';

const projects = [
  {
    title: 'Personal Scheduling Management',
    hook: 'Feature-based frontend structure separating pages, reusable components, and API services.',
    challenge: 'Need for a maintainable, calendar-oriented application with robust notification UX and offline testing capabilities.',
    solution: 'Designed a Next.js/TypeScript architecture with Firebase Cloud Messaging. Wrote Jest and Playwright E2E tests with mocked APIs to validate user journeys without live backend dependencies.',
    impact: 'Built a production-style web app with authentication, device registration workflows, and automated CI/CD pipelines via GitHub Actions.',
    tech: ['Next.js', 'TypeScript', 'Firebase', 'Jest', 'Playwright', 'GitHub Actions', 'Vercel'],
    year: '2026',
    links: [
      { label: 'GitHub', url: 'https://github.com/coquach/Personal-Scheduling-Management' }
    ]
  },
  {
    title: 'Sentimeta – AI Social Network',
    hook: 'Social networking web interfaces for personal feed, post creation, and emotion analysis.',
    challenge: 'Managing real-time social interactions, cross-platform code sharing, and emotion/sentiment signals across web and mobile clients.',
    solution: 'Architected a Turborepo monorepo sharing TypeScript models and API contracts. Integrated REST APIs and WebSocket events for real-time chat updates.',
    impact: 'Created reusable UI patterns and designed feed experiences based on engagement signals, freshness, and user affinity.',
    tech: ['Next.js', 'React', 'Turborepo', 'WebSocket', 'Tailwind CSS', 'REST APIs'],
    year: '2025 - 2026',
    links: [
      { label: 'GitHub', url: 'https://github.com/coquach/social-network-2.0' }
    ]
  },
  {
    title: 'Online Movie Ticket Booking',
    hook: 'Complex multi-step booking states with real-time seat availability synchronization.',
    challenge: 'Handling seat expiration, invalid reservations, payment feedback, and consistent page-to-page data in a multi-step booking flow.',
    solution: 'Developed booking flows integrated with API Gateway and WebSockets. Collaborated in a 7-member Agile/Scrum team using shared UI conventions.',
    impact: 'Supported real-time booking UX, reflecting seat and reservation state changes instantly via backend/WebSocket-driven workflows.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'NestJS APIs', 'WebSocket'],
    year: '2025',
    links: [
      { label: 'GitHub', url: 'https://github.com/UIT-Developer/movie-hub' }
    ]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 relative border-t border-white/5 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Architecture</h2>
          <h3 className="text-3xl md:text-5xl font-display font-medium text-white mb-6">Production-Grade Features.</h3>
          <p className="text-zinc-400 text-lg max-w-2xl font-light">Solving complex real-world architectural problems with scalable solutions.</p>
        </motion.div>

        <div className="flex flex-col">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
              className="group py-12 border-t border-white/10 grid md:grid-cols-[1fr,2fr] gap-8 lg:gap-16 items-start hover:bg-white/[0.02] transition-colors -mx-6 px-6 md:-mx-12 md:px-12 lg:-mx-24 lg:px-24"
            >
              <div>
                 <div className="flex justify-between items-baseline mb-4">
                   <h3 className="text-2xl font-medium text-white  leading-snug">{project.title}</h3>
                   {project.links && project.links.map(link => (
                     <a 
                       key={link.url}
                       href={link.url}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="text-xs font-mono text-zinc-400 hover:text-white uppercase tracking-widest transition-colors flex items-center gap-1"
                     >
                       {link.label}
                       <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                     </a>
                   ))}
                 </div>
                 <div className="text-xs font-mono text-zinc-500 mb-6">{project.year}</div>
                 <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-2 py-1 bg-white/5 text-zinc-400 text-[10px] font-mono tracking-tight uppercase border border-white/5">
                      {t}
                    </span>
                  ))}
                 </div>
              </div>

              <div className="space-y-8 pt-1">
                <p className="text-white text-lg font-light leading-relaxed">&quot;{project.hook}&quot;</p>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-3">The Challenge</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">{project.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-3">The Solution</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">{project.solution}</p>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <h4 className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-3">Impact</h4>
                  <p className="text-zinc-200 font-mono text-sm leading-relaxed">{project.impact}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
