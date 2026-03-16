import { motion } from "motion/react";
import { Play } from "lucide-react";

export function Hero() {
  const headline = "Crafting Visual Stories".split(" ");
  const marqueeText = "COLOR GRADING • VIDEO EDITING • VISUAL EFFECTS • ".repeat(4);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-accent-teal/15 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-accent-amber/10 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            x: [0, 50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-indigo-500/10 blur-[120px]"
        />
      </div>

      {/* Kinetic Marquee Text in Background */}
      <div className="absolute inset-0 flex items-center opacity-[0.04] pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="whitespace-nowrap flex w-max"
        >
          <h1 className="text-[15vw] font-black uppercase tracking-tighter">
            {marqueeText}
          </h1>
          <h1 className="text-[15vw] font-black uppercase tracking-tighter">
            {marqueeText}
          </h1>
        </motion.div>
      </div>

      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-accent-teal font-semibold tracking-[0.2em] uppercase text-xs md:text-sm mb-6">
            Rafiaad Ahmed Rohaan | Video Editor & Colorist
          </h2>
        </motion.div>
        
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.2 }
            }
          }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-8 flex flex-wrap justify-center gap-x-4 gap-y-2"
        >
          {headline.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40, rotate: 4 },
                visible: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", damping: 14, stiffness: 100 } }
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
          <div className="w-full hidden md:block" />
          <motion.span 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.8 } }
            }}
            className="text-white/70 italic font-light tracking-wide inline-block mt-2"
          >
            Through Edit & Color.
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-6"
        >
          <motion.a 
            href="#portfolio"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent-teal text-black font-semibold px-8 py-4 rounded-full hover:bg-white transition-colors duration-300 flex items-center gap-2"
          >
            <Play size={18} className="fill-black" />
            View Work
          </motion.a>
          <motion.a 
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-white/30 text-white font-medium px-8 py-4 rounded-full hover:bg-white/10 transition-colors duration-300"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <motion.span 
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="text-[10px] font-bold uppercase tracking-[0.3em] text-white"
        >
          Scroll
        </motion.span>
        <div className="relative w-[1px] h-16 bg-white/10 overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-white/80 to-transparent"
          />
        </div>
      </motion.div>

      {/* Bottom Fade to blend with the next section */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
