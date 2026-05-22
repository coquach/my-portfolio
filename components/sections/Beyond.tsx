"use client";

import { motion } from 'motion/react';
import { MessageSquare, Users2, Trophy, Merge } from 'lucide-react';

const softSkills = [
  {
    title: 'English Proficiency',
    icon: MessageSquare,
    description: 'TOEIC 800. Strong ability to communicate complex technical paradigms clearly and consume global engineering documentation efficiently.'
  },
  {
    title: 'Hackathon Competitor',
    icon: Trophy,
    description: 'Top 30 GDGs Hackathon. I thrive under pressure, rapidly prototyping solutions and making critical architecture decisions on deadlines.'
  },
  {
    title: 'Agile & Code Reviews',
    icon: Merge,
    description: 'Avid code reviewer and meticulous PR author. I believe in zero-friction collaboration through clean Git history and constructive feedback.'
  },
  {
    title: 'Cross-Functional Empathy',
    icon: Users2,
    description: 'Functioning effectively with designers and backend teams via Jira and Figma to ensure technical constraints match product vision.'
  }
];

export function Beyond() {
  return (
    <section className="py-32 relative border-t border-white/5 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 max-w-2xl"
        >
          <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Team Dynamics</h2>
          <h3 className="text-3xl md:text-5xl font-display font-medium text-white mb-6">Beyond the Code.</h3>
          <p className="text-zinc-400 text-lg font-light">Why I am a force multiplier in a team environment.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {softSkills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 bg-[#0a0a0a] group"
            >
              <div className="flex items-center gap-4 mb-6">
                <skill.icon className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors" />
                <h3 className="text-xl font-medium text-white">{skill.title}</h3>
              </div>
              <p className="text-zinc-400 leading-relaxed text-base font-light">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
