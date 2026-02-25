import { useState } from "react";
import { motion } from "framer-motion";
import { useProjects } from "@/hooks/use-projects";
import { StreamingModal } from "@/components/ui/StreamingModal";
import type { Project } from "@shared/schema";
import { Play } from "lucide-react";

export function Discography() {
  const { data: projects, isLoading } = useProjects();
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  return (
    <section className="bg-black py-24 md:py-32 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
              Discography
            </span>
            <h2 className="text-4xl md:text-5xl font-display text-white">
              Selected Works
            </h2>
          </motion.div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-[#0A0A0A] aspect-square w-full border border-white/5" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-[#0A0A0A] border border-white/5 overflow-hidden"
              >
                <div className="aspect-square overflow-hidden relative">
                  <motion.img 
                    src={project.coverImg} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="w-16 h-16 rounded-full bg-accent text-black flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-110"
                    >
                      <Play className="ml-1" size={24} fill="currentColor" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-display text-white group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-white/50 tracking-widest">{new Date(project.releaseDate).getFullYear()}</span>
                  </div>
                  <p className="text-sm text-white/50 line-clamp-2 mt-2 font-light">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <StreamingModal 
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
        links={activeModalProject?.links || null}
        title={activeModalProject?.title}
      />
    </section>
  );
}
