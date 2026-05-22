"use client";

import { motion } from 'motion/react';
import { BookOpen, Code2, Rocket } from 'lucide-react';

const timeline = [
  {
    id: 'education',
    title: 'Academic Foundation',
    icon: BookOpen,
    description: 'Pursuing a B.Sc. in Software Engineering at the University of Information Technology (UIT - VNUHCM). Maintaining a GPA of 8.99/10 with an expected graduation in 2027.',
  },
  {
    id: 'execution',
    title: 'Technical Execution',
    icon: Code2,
    description: 'Translating theoretical depth into scalable, API-driven web applications. Architecting feature-based modules with Next.js and Turborepo, enforcing reliability through Playwright E2E tests, and configuring GitHub Actions CI/CD workflows.',
  },
  {
    id: 'milestones',
    title: 'Milestones & Activities',
    icon: Rocket,
    description: 'Recognized with the Academic Encouragement Scholarship. Placed Top 30 at GDGs On Campus Hackathon Vietnam 2026. Proficient in English (TOEIC Listening & Reading 800, Speaking & Writing 250).',
  }
];

export function About() {
  return (
    <section id="about" className="py-32 relative border-t border-white/5 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-[1fr,2fr] gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Background</h2>
            <h3 className="text-3xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">Continuous Engineering Evolution.</h3>
            <p className="text-zinc-500 text-base font-light">From theoretical excellence to building production-ready architectures.</p>
          </motion.div>

          <div className="space-y-16">
            {timeline.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className="flex gap-6">
                  <div className="mt-1">
                    <item.icon className="w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-xl font-medium text-white mb-3">{item.title}</h4>
                    <p className="text-zinc-400 leading-relaxed text-base font-light max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
