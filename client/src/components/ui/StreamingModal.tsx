import { motion, AnimatePresence } from "framer-motion";
import { X, Headphones, Radio, PlayCircle, Music, Youtube, Video } from "lucide-react";
import type { Project } from "@shared/schema";

interface StreamingModalProps {
  isOpen: boolean;
  onClose: () => void;
  links: Project['links'] | null;
  title?: string;
}

export function StreamingModal({ isOpen, onClose, links, title }: StreamingModalProps) {
  if (!links) return null;

  const platforms = [
    { key: 'spotify', label: 'Spotify', icon: Music, color: 'hover:text-[#1DB954]' },
    { key: 'apple', label: 'Apple Music', icon: PlayCircle, color: 'hover:text-[#FA243C]' },
    { key: 'youtube', label: 'YouTube Music', icon: Youtube, color: 'hover:text-[#FF0000]' },
    { key: 'yt_video', label: 'Watch Video', icon: Video, color: 'hover:text-[#FF0000]' },
    { key: 'audiomack', label: 'Audiomack', icon: Headphones, color: 'hover:text-[#FFA200]' },
    { key: 'boomplay', label: 'Boomplay', icon: Radio, color: 'hover:text-[#FF0000]' },
  ] as const;

  const availablePlatforms = platforms.filter(p => links[p.key as keyof typeof links]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-[#0A0A0A] border border-white/10 w-full max-w-md p-8 relative shadow-2xl shadow-accent/10"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-8">
              <h3 className="font-display text-2xl text-white mb-2 tracking-wider">Listen Now</h3>
              {title && <p className="text-accent text-sm tracking-widest uppercase">{title}</p>}
            </div>

            <div className="flex flex-col gap-3">
              {availablePlatforms.length > 0 ? (
                availablePlatforms.map((platform, i) => {
                  const url = links[platform.key as keyof typeof links];
                  if (!url) return null;
                  
                  return (
                    <motion.a
                      key={platform.key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all duration-300 group`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="text-white/80 group-hover:text-white tracking-wide flex items-center gap-3 font-medium">
                        <platform.icon size={20} className={`text-white/50 transition-colors ${platform.color}`} />
                        {platform.label}
                      </span>
                      <span className="text-xs uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                        Play
                      </span>
                    </motion.a>
                  );
                })
              ) : (
                <p className="text-white/50 text-center py-4">No streaming links available for this release.</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
