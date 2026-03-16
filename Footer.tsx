import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { GripVertical } from "lucide-react";

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center mb-16"
      >
        <h3 className="text-accent-teal text-xs font-semibold tracking-[0.2em] uppercase mb-3">
          The Art of Color Grading
        </h3>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-center">
          From LOG to Cinematic
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative w-full aspect-video max-h-[70vh] rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-2xl shadow-black/50"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
      >
        {/* After Image (Color Graded) - Background */}
        <img
          src="https://img.youtube.com/vi/sWNcfOlJOWI/maxresdefault.jpg"
          onError={(e) => { e.currentTarget.src = "https://img.youtube.com/vi/sWNcfOlJOWI/hqdefault.jpg"; }}
          alt="Color Graded Footage"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.15em] text-white border border-white/10">
          AFTER (GRADED)
        </div>

        {/* Before Image (LOG) - Foreground */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img
            src="https://img.youtube.com/vi/sWNcfOlJOWI/maxresdefault.jpg"
            onError={(e) => { e.currentTarget.src = "https://img.youtube.com/vi/sWNcfOlJOWI/hqdefault.jpg"; }}
            alt="LOG Footage"
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.8] contrast-75 brightness-110 pointer-events-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.15em] text-white border border-white/10">
            BEFORE (LOG)
          </div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          <motion.div 
            animate={{ scale: isDragging ? 0.9 : [1, 1.15, 1] }}
            transition={{ repeat: isDragging ? 0 : Infinity, duration: 2, ease: "easeInOut" }}
            className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-black"
          >
            <GripVertical size={20} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
