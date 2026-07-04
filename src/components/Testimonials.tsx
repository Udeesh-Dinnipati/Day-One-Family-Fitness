import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare } from 'lucide-react';
import { testimonials, gymInfo } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-zinc-950 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-lime-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Real Feedback
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Hear From Our <span className="text-lime-400">Gym Family</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm sm:text-base">
            See why the Lampasas community rates us 4.8 stars out of 53 reviews. Real members, genuine results, and simple prices.
          </p>

          {/* Aggregate Rating Banner */}
          <div className="inline-flex items-center gap-3 bg-zinc-900 border border-white/5 px-5 py-2.5 rounded-2xl mt-8 shadow-xl">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 text-lime-400 fill-lime-400" />
              ))}
            </div>
            <span className="text-xs font-mono text-zinc-200">
              <strong>4.8 / 5.0 Rating</strong> ({testimonials.length + 49} reviews on Google)
            </span>
          </div>
        </div>

        {/* Carousel Slider */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          
          <div className="overflow-hidden min-h-[220px] relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-zinc-900 border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl relative w-full text-center md:text-left flex flex-col md:flex-row gap-6 items-center"
              >
                {/* Decorative Giant Quote */}
                <div className="absolute right-8 top-6 text-zinc-850 z-0 select-none">
                  <Quote className="w-24 h-24 rotate-180 opacity-40 text-zinc-800" />
                </div>

                {/* Avatar / Icon */}
                <div className="p-4 bg-lime-400/10 text-lime-400 rounded-2xl border border-lime-400/10 shrink-0 z-10">
                  <MessageSquare className="w-8 h-8" />
                </div>

                {/* Feedback text */}
                <div className="relative z-10 flex-1 space-y-4">
                  <p className="text-sm md:text-base text-zinc-200 leading-relaxed font-sans italic">
                    &ldquo;{testimonials[activeIndex].text}&rdquo;
                  </p>
                  
                  <div>
                    <h4 className="text-base font-display font-black text-zinc-100 uppercase tracking-tight italic">
                      {testimonials[activeIndex].author}
                    </h4>
                    <div className="flex items-center justify-center md:justify-start gap-3 mt-1.5 text-xs">
                      <span className="text-lime-400 font-mono text-[10px] uppercase bg-lime-400/5 border border-lime-400/10 px-2 py-0.5 rounded font-bold">
                        {testimonials[activeIndex].role || 'Gym Member'}
                      </span>
                      <span className="text-zinc-500 font-mono text-[10px]">
                        {testimonials[activeIndex].date}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center md:justify-between items-center gap-4 mt-8 md:absolute md:inset-y-0 md:left-0 md:right-0 md:mt-0 md:pointer-events-none md:px-0">
            <button
              onClick={handlePrev}
              className="p-3 bg-zinc-900 border border-white/5 text-zinc-400 hover:text-lime-400 hover:border-lime-400/30 rounded-full cursor-pointer transition-all duration-200 active:scale-95 md:pointer-events-auto shadow-xl"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-zinc-900 border border-white/5 text-zinc-400 hover:text-lime-400 hover:border-lime-400/30 rounded-full cursor-pointer transition-all duration-200 active:scale-95 md:pointer-events-auto shadow-xl"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${
                  activeIndex === index ? 'bg-lime-400 w-6' : 'bg-zinc-700'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              ></button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
