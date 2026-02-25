import { motion } from "framer-motion";
import { Link } from "wouter";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        {/* luxury dark artist portrait */}
        <motion.img 
          src="https://pixabay.com/get/g261b4043456c9fa0d7ae79ac0d120d05006fdd93946a299737244f5aef7172e223c0cb7af50ece5d47b9ed2bb9e1acde05d39aed65bd2e0cf374d2461af2d943_1280.jpg" 
          alt="Voice ov Yola"
          className="w-full h-full object-cover object-center opacity-60 mix-blend-luminosity"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] pointer-events-none opacity-80" />
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span 
          variants={itemVariants}
          className="block text-accent text-sm md:text-base font-semibold tracking-[0.4em] uppercase mb-6"
        >
          The Official Hub
        </motion.span>
        
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-display text-white mb-8 leading-tight text-glow"
        >
          Voice ov Yola
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-white/70 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto"
        >
          Experience the authentic sound of Adamawa. A fusion of culture, rhythm, and raw storytelling.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/music" className="w-full sm:w-auto px-8 py-4 bg-accent text-black font-semibold tracking-widest uppercase text-sm hover:bg-white hover:text-black transition-colors duration-300 text-center">
            Stream Latest Release
          </Link>
          <Link href="/about" className="w-full sm:w-auto px-8 py-4 border border-white/30 text-white font-semibold tracking-widest uppercase text-sm hover:border-accent hover:text-accent transition-colors duration-300 text-center">
            Discover the Artist
          </Link>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/40 text-xs tracking-widest uppercase writing-vertical-rl">Scroll</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent"
          animate={{ scaleY: [0, 1, 0], transformOrigin: ["top", "top", "bottom"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
