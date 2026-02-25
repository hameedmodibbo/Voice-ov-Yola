import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Bio } from "@/components/sections/Bio";
import { Discography } from "@/components/sections/Discography";
import { UpcomingShows } from "@/components/sections/UpcomingShows";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-black min-h-screen"
    >
      <Navbar />
      <main>
        <Hero />
        <Bio />
        <UpcomingShows />
        <Discography />
        <BookingCTA />
      </main>
      <Footer />
    </motion.div>
  );
}
