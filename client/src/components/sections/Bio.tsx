import { motion } from "framer-motion";
import { Link } from "wouter";

export function Bio() {
  return (
    <section className="bg-black py-24 md:py-32 relative">
      {/* Subtle texture/gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[3/4] relative z-10 overflow-hidden border border-white/10">
              {/* aesthetic portrait of artist in shadows */}
              <motion.img 
                src="https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=800&auto=format&fit=crop" 
                alt="Voice ov Yola Portrait" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
              />
            </div>
            {/* Gold Accent Frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-accent z-0" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <span className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
              The Genesis
            </span>
            <h2 className="text-4xl md:text-5xl font-display text-white mb-8 leading-tight">
              Rooted in Tradition, <br />
              <span className="italic text-white/80">Raised for the World.</span>
            </h2>
            
            <div className="space-y-6 text-white/70 font-light leading-relaxed mb-10">
              <p>
                Hailing from the vibrant landscapes of Adamawa State, Voice ov Yola is more than just a musical artist; he is a storyteller weaving the rich cultural tapestry of his heritage into contemporary sounds. 
              </p>
              <p>
                His music bridges the gap between generations, combining traditional rhythms with modern lyrical prowess. Every beat, every bar is a reflection of his journey from the streets of Yola to the global stage, uncompromising in authenticity and relentless in execution.
              </p>
            </div>
            
            <Link 
              href="/about" 
              className="group inline-flex items-center gap-4 text-accent uppercase tracking-widest text-sm font-semibold w-max"
            >
              <span>Read Full Story</span>
              <motion.span 
                className="block w-8 h-[1px] bg-accent group-hover:w-16 transition-all duration-300" 
              />
            </Link>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
