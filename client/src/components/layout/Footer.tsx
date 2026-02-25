import { motion } from "framer-motion";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-black py-16 border-t border-white/5 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-32 bg-accent/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center relative z-10">
        <motion.h2 
          className="text-2xl md:text-3xl font-display tracking-[0.3em] uppercase text-white mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Voice ov Yola
        </motion.h2>
        
        <motion.div 
          className="flex flex-wrap justify-center gap-8 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Link href="/" className="text-sm tracking-widest uppercase text-white/50 hover:text-accent transition-colors">Home</Link>
          <Link href="/about" className="text-sm tracking-widest uppercase text-white/50 hover:text-accent transition-colors">About</Link>
          <Link href="/music" className="text-sm tracking-widest uppercase text-white/50 hover:text-accent transition-colors">Music</Link>
          <Link href="/gallery" className="text-sm tracking-widest uppercase text-white/50 hover:text-accent transition-colors">Gallery</Link>
        </motion.div>
        
        <motion.div 
          className="text-xs text-white/30 tracking-wider text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          &copy; {new Date().getFullYear()} Voice ov Yola. All Rights Reserved.
          <br className="md:hidden mt-2" />
          <span className="hidden md:inline mx-2">|</span>
          Official Artist Website
        </motion.div>
      </div>
    </footer>
  );
}
