import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="bg-black min-h-screen pt-24">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-6 md:px-12 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
            Artist Biography
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-white mb-8">
            The Story of <br/><span className="text-glow text-accent italic">Yola</span>
          </h1>
        </motion.div>

        <motion.div 
          className="w-full aspect-video mb-16 overflow-hidden border border-white/10"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1600&auto=format&fit=crop" 
            alt="Studio Session" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>

        <motion.div 
          className="prose prose-invert prose-lg md:prose-xl mx-auto font-light leading-relaxed text-white/70"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-2xl text-white font-medium mb-8">
            Born amidst the cultural heartland of Adamawa State, Voice ov Yola emerged as a testament to the resilient spirit of Northern Nigerian creativity.
          </p>
          <p>
            From an early age, the sounds of traditional instruments clashing with urban radio shaped his sonic palette. His music is an architectural wonder—building layers of deep, introspective lyricism over beats that command movement. It's a luxury experience in auditory form, meticulously crafted to elevate the listener.
          </p>
          <p>
            With his debut project creating waves across the continent, Voice ov Yola has established himself not just as a rapper or singer, but as a cultural ambassador. His unique tone—gritty yet refined, aggressive yet vulnerable—has carved out a niche that belongs entirely to him.
          </p>
          
          <blockquote className="border-l-2 border-accent pl-6 my-12 text-white/90 italic font-display text-2xl">
            "I don't just make music to be heard; I make music to be felt in the marrow of your bones. This is the voice of my people, amplified."
          </blockquote>
          
          <p>
            Currently independent and leading his own movement, the artist focuses on quality over quantity. Every release is treated as a major event, accompanied by stunning visuals and an uncompromising aesthetic that demands attention. The journey has just begun, but the legacy is already being written.
          </p>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
