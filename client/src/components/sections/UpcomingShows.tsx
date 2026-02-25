import { motion } from "framer-motion";
import { Link } from "wouter";
import { EVENTS } from "@/lib/eventData";

export function UpcomingShows() {
  const featuredShows = EVENTS.slice(0, 4);

  return (
    <section className="py-24 px-6 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-accent font-semibold mb-4">Live Performance</h2>
          <h3 className="text-4xl md:text-5xl font-display text-white">Upcoming Shows</h3>
        </motion.div>

        <div className="space-y-0">
          {featuredShows.map((show, i) => (
            <motion.div
              key={show.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group flex flex-col md:flex-row items-start md:items-center py-8 border-b border-white/10 hover:bg-white/5 transition-colors px-4"
            >
              <div className="w-full md:w-1/4 mb-2 md:mb-0">
                <span className="text-accent font-mono text-lg tracking-tighter">{show.date}</span>
              </div>
              <div className="w-full md:w-2/4 mb-4 md:mb-0">
                <h4 className="text-white text-xl md:text-2xl font-medium group-hover:text-accent transition-colors">
                  {show.name}
                </h4>
                <p className="text-white/50 text-sm mt-1">{show.venue}</p>
              </div>
              <div className="w-full md:w-1/4 text-left md:text-right">
                <span className="text-white/70 uppercase tracking-widest text-xs">
                  {show.city}, {show.state}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Link href="/about#booking" className="text-white/50 hover:text-accent text-sm uppercase tracking-[0.2em] transition-colors inline-block pb-1 border-b border-white/10 hover:border-accent">
            View All Shows & Booking Info
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
