"use client";

import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { Mail, Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-32 relative border-t border-white/5 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12"
        >
          <div className="space-y-6 max-w-xl">
            <h2 className="text-5xl md:text-7xl font-display font-medium text-white tracking-tighter leading-[0.9]">
              Let&apos;s build <br />something.
            </h2>
            <p className="text-zinc-400 text-lg font-light leading-relaxed">
              I am actively looking for 2026 Intern / Fresher roles. <br className="hidden md:block" />If you&apos;re building ambitious products, let&apos;s talk.
            </p>
          </div>

          <div className="flex flex-col gap-4 w-full md:w-auto">
            <Button size="lg" className="rounded-none h-14 px-8 bg-white text-black hover:bg-zinc-200" asChild>
              <a href="mailto:vinhco131025@gmail.com">
                <Mail className="w-4 h-4 mr-2" />
                vinhco131025@gmail.com
              </a>
            </Button>
            <div className="flex gap-4">
              <Button size="lg" variant="outline" className="rounded-none h-14 flex-1 border-white/10 hover:bg-white/5" asChild>
                <a href="https://github.com/vinhco131025" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-14 flex-1 border-white/10 hover:bg-white/5" asChild>
                <a href="https://www.linkedin.com/in/c%C6%A1-qu%C3%A1ch-v%C4%A9nh-2922092a0" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
          
        <div className="pt-16 mt-32 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-zinc-600 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Quach Vinh Co</p>
          <p>Next.js • Tailwind CSS • Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
