import { motion } from "framer-motion";
import { Link } from "wouter";

export function BookingCTA() {
  return (
    <section className="relative py-32 overflow-hidden bg-black">
      {/* Subtle Background Texture/Blur */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=2000&auto=format&fit=crop" 
          alt="Performance Backdrop" 
          className="w-full h-full object-cover grayscale blur-sm"
        />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-display text-white mb-6 leading-tight">
            Bring the Sound of Yola <br /> to Your Stage
          </h2>
          <p className="text-white/70 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto">
            Now accepting professional inquiries for concerts, private events, and festivals. Let's create an unforgettable experience.
          </p>
          
          <Link href="/about#booking">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent text-black px-10 py-5 uppercase tracking-[0.2em] font-bold text-sm hover:bg-white transition-colors"
            >
              Secure a Booking
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
