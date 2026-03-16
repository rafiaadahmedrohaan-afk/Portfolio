import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 px-6 max-w-4xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Let's Create Something <span className="text-accent-amber italic font-light">Extraordinary.</span>
        </h2>
        <p className="text-white/60 text-lg font-light leading-relaxed max-w-2xl mx-auto">
          Available for freelance opportunities worldwide. Fill out the form below or reach out directly via email.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="space-y-8"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label htmlFor="name" className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/50 ml-4">Name</label>
            <input
              type="text"
              id="name"
              className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-accent-amber/50 focus:bg-white/10 transition-all duration-300"
              placeholder="Rafiaad Ahmed Rohaan"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/50 ml-4">Email</label>
            <input
              type="email"
              id="email"
              className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-accent-amber/50 focus:bg-white/10 transition-all duration-300"
              placeholder="john@example.com"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="message" className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/50 ml-4">Message</label>
          <textarea
            id="message"
            rows={4}
            className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-accent-amber/50 focus:bg-white/10 transition-all duration-300 resize-none"
            placeholder="Tell me about your project..."
          />
        </div>
        <div className="flex justify-center pt-4">
          <button
            type="submit"
            className="bg-accent-amber text-black font-semibold px-10 py-4 rounded-full hover:bg-white transition-colors duration-300 flex items-center gap-2 group"
          >
            Send Message
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </motion.form>
    </section>
  );
}
