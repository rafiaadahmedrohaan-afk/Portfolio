import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, X } from "lucide-react";

const projects = [
  {
    id: "brtTiUJO2MY",
    title: "Honey Comb",
    category: "Short",
    roles: ["Video Editing", "Color Graded", "Cinematography"],
    videoId: "brtTiUJO2MY",
    isShort: true,
  },
  {
    id: "fNc2r6TWPWk",
    title: "Honey Mini Pack",
    category: "Short",
    roles: ["Video Editing", "Color Graded", "Cinematography"],
    videoId: "fNc2r6TWPWk",
    isShort: true,
  },
  {
    id: "CxBBJWoED1M",
    title: "Mustard Honey",
    category: "Short",
    roles: ["Video Editing", "Color Graded", "Cinematography"],
    videoId: "CxBBJWoED1M",
    isShort: true,
  },
  {
    id: "Bu1mr4nGE70",
    title: "Laccha Semai",
    category: "Short",
    roles: ["Video Editing", "Color Graded", "Cinematography"],
    videoId: "Bu1mr4nGE70",
    isShort: true,
  },
  {
    id: "sWNcfOlJOWI",
    title: "Thursday Night",
    category: "Cinematic Color",
    roles: ["Video Editing", "Color Graded", "Cinematography"],
    videoId: "sWNcfOlJOWI",
    isShort: false,
  },
  {
    id: "bVvS5zC6Lbw",
    title: "Losing Interest",
    category: "Cinematic Color",
    roles: ["Video Editing", "Color Graded", "Cinematography"],
    videoId: "bVvS5zC6Lbw",
    isShort: false,
  },
  {
    id: "30HNhK8l2iA",
    title: "Short Edit 5",
    category: "Short",
    roles: ["Video Editing", "Color Graded", "Cinematography"],
    videoId: "30HNhK8l2iA",
    isShort: true,
  },
];

export function Portfolio() {
  const [activeVideo, setActiveVideo] = useState<typeof projects[0] | null>(null);

  return (
    <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Selected Works</h2>
        <div className="w-20 h-1 bg-accent-teal rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.02, 
              y: -8,
              boxShadow: "0 25px 50px -12px rgba(0, 240, 255, 0.25)"
            }}
            onClick={() => setActiveVideo(project)}
            className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 cursor-pointer transition-colors duration-300 hover:border-accent-teal/30"
          >
            <div className={`aspect-[4/5] overflow-hidden relative`}>
              <img
                src={`https://img.youtube.com/vi/${project.videoId}/hqdefault.jpg`}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-90 group-hover:scale-100">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                  <Play className="text-white ml-1" size={24} fill="currentColor" />
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-accent-teal text-[10px] font-bold tracking-[0.2em] uppercase mb-2">
                  {project.category}
                </p>
                <h3 className="text-2xl font-display font-semibold tracking-tight mb-3">{project.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.roles.map((role) => (
                    <span
                      key={role}
                      className="text-[9px] font-medium uppercase tracking-[0.15em] px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/80"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setActiveVideo(null)}
          >
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-50"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`relative w-full max-w-5xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 ${
                activeVideo.isShort ? "aspect-[9/16] max-h-[85vh] max-w-md mx-auto" : "aspect-video"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
