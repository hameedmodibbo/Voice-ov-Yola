import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { useProjects } from "@/hooks/use-projects";
import { StreamingModal } from "@/components/ui/StreamingModal";
import { useState } from "react";
import type { Project } from "@shared/schema";
import { Play } from "lucide-react";

export default function Music() {
  const { data: projects, isLoading } = useProjects();
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  return (
    <div className="bg-black min-h-screen pt-24">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
            Full Catalog
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-white">
            Releases
          </h1>
        </motion.div>

        {isLoading ? (
          <div className="space-y-12">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse bg-[#0A0A0A] h-64 w-full border border-white/5" />
            ))}
          </div>
        ) : (
          <div className="space-y-16">
            {projects?.map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col md:flex-row gap-8 bg-[#0A0A0A] border border-white/5 p-4 md:p-8 group hover:border-white/20 transition-colors"
              >
                {/* Cover Art */}
                <div className="w-full md:w-1/3 aspect-square relative overflow-hidden flex-shrink-0">
                  <img 
                    src={project.coverImg} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="w-16 h-16 rounded-full bg-accent text-black flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300"
                    >
                      <Play className="ml-1" size={24} fill="currentColor" />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="w-full md:w-2/3 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="text-xs text-accent tracking-[0.2em] uppercase font-semibold block mb-2">
                      Released: {project.releaseDate}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display text-white mb-4">
                      {project.title}
                    </h2>
                  </div>
                  
                  <p className="text-white/60 font-light leading-relaxed mb-8 max-w-2xl text-lg">
                    {project.description}
                  </p>

                  <button 
                    onClick={() => setActiveModalProject(project)}
                    className="self-start px-8 py-3 border border-accent text-accent tracking-widest uppercase text-sm font-medium hover:bg-accent hover:text-black transition-all duration-300"
                  >
                    Listen Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <StreamingModal 
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
        links={activeModalProject?.links || null}
        title={activeModalProject?.title}
      />

      <Footer />
    </div>
  );
}
