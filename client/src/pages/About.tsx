import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const UPCOMING_EVENTS = [
  { date: "Oct 12, 2025", name: "Adamawa Cultural Night", venue: "Mahmud Ribadu Square, Yola" },
  { date: "Nov 05, 2025", name: "Northern Vibes Concert", venue: "AUN Hotel Conference Hall" },
  { date: "Dec 20, 2025", name: "Voice ov Yola: Homecoming", venue: "Yola Township Stadium" },
];

function BookingSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    eventType: "",
    location: "",
    date: "",
    requirements: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const emailBody = `
Booking Inquiry for Voice ov Yola
---------------------------------
Name: ${formData.name}
Email/Phone: ${formData.contact}
Event Type: ${formData.eventType}
Location: ${formData.location}
Date: ${formData.date}
Details: ${formData.requirements}
    `.trim();

    const mailtoLink = `mailto:booking@voiceovyola.com?subject=Booking Inquiry - ${formData.name}&body=${encodeURIComponent(emailBody)}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="booking" className="mt-32 pt-20 border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-display text-white mb-8">Tour Dates</h2>
          <div className="space-y-6">
            {UPCOMING_EVENTS.map((event, i) => (
              <div key={i} className="flex justify-between items-start border-b border-white/5 pb-4 group">
                <div>
                  <p className="text-accent text-sm font-mono mb-1">{event.date}</p>
                  <p className="text-white text-lg font-medium group-hover:text-accent transition-colors">{event.name}</p>
                </div>
                <p className="text-white/50 text-sm text-right">{event.venue}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-display text-white mb-8">Booking Inquiries</h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <input
                  required
                  type="text"
                  placeholder="Contact Name"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-accent transition-colors placeholder:text-white/20"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="group">
                <input
                  required
                  type="text"
                  placeholder="Email or Phone Number"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-accent transition-colors placeholder:text-white/20"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <select
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                  value={formData.eventType}
                  onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                >
                  <option value="" disabled className="bg-black">Event Type</option>
                  <option value="Concert" className="bg-black">Concert</option>
                  <option value="Private Event" className="bg-black">Private Event</option>
                  <option value="Festival" className="bg-black">Festival</option>
                  <option value="Corporate" className="bg-black">Corporate</option>
                </select>
              </div>
              <div className="group">
                <input
                  required
                  type="text"
                  placeholder="Event Location (City/State)"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-accent transition-colors placeholder:text-white/20"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
            </div>

            <div className="group">
              <input
                required
                type="text"
                placeholder="Preferred Date (e.g. Oct 2025)"
                className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-accent transition-colors placeholder:text-white/20"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>

            <div className="group">
              <textarea
                placeholder="Special Requirements / Event Details"
                className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-accent transition-colors placeholder:text-white/20 min-h-[100px] resize-none"
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              />
            </div>

            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full bg-white text-black py-4 uppercase tracking-[0.2em] font-semibold hover:bg-accent transition-colors flex justify-center items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Sending...
                </>
              ) : (
                "Send Request"
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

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
        
        <BookingSection />
      </main>

      <Footer />
    </div>
  );
}
