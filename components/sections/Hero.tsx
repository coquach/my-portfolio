"use client";

import { motion } from 'motion/react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ArrowRight, FileText, Github, Download } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/Dialog";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto w-full pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
  

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-medium tracking-tighter text-white leading-[0.95] mb-8">
            Quach Vinh Co
            <span className="block text-zinc-600 mt-2">Engineering interfaces.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-zinc-400 leading-snug max-w-2xl font-light mb-12">
            Software Engineering student at UIT - VNUHCM (GPA 8.99). Bridging theoretical depth with production-grade Next.js architectures.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button size="lg" className="rounded-none h-14 px-8 text-sm tracking-wide bg-white text-black hover:bg-zinc-200 transition-colors" asChild>
              <a href="#projects">
                View Work
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
            
            <div className="flex items-center gap-4">
              <Button variant="outline" size="lg" className="rounded-none h-14 px-6 border-white/20 hover:bg-white/5" asChild>
                <a href="https://github.com/vinhco131025" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="lg" className="rounded-none h-14 px-6 border-white/20 hover:bg-white/5 gap-2">
                    <FileText className="w-4 h-4" />
                    Resume
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl h-[90vh] flex flex-col p-0 gap-0 border-white/10 bg-[#0a0a0a] rounded-none overflow-hidden shadow-2xl">
                  <DialogHeader className="p-4 border-b border-white/10 flex flex-row items-center justify-between bg-zinc-900/50">
                    <DialogTitle className="text-zinc-200 font-mono text-xs tracking-widest uppercase">
                      Quach_Vinh_Co_CV.pdf
                    </DialogTitle>
                    <Button variant="outline" size="sm" className="rounded-none gap-2 mr-8 border-white/20 hover:bg-white/10 text-white" asChild>
                      <a href="/CV - Frontend developer.pdf" download="CV - Frontend developer.pdf">
                        <Download className="w-4 h-4" />
                        Download PDF
                      </a>
                    </Button>
                  </DialogHeader>
                  <div className="flex-1 w-full bg-[#0a0a0a] overflow-hidden relative">
                    <iframe 
                      src="/CV.pdf" 
                      className="w-full h-full border-none absolute inset-0 text-white"
                      title="CV PDF Viewer"
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
