import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Trophy, Calendar, Users, Star, ArrowRight } from 'lucide-react';
import { gymInfo } from '../data';

interface HeroProps {
  onJoinNowClick: () => void;
  onBookFreeTrialClick: () => void;
}

export default function Hero({ onJoinNowClick, onBookFreeTrialClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-20 group">
      {/* Decorative background grids and glowing lights */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
      
      {/* Hero background image in grayscale with hover effect */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center grayscale opacity-30 group-hover:scale-105 transition-transform duration-1000 z-0"></div>

      {/* Decorative energy blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-lime-400/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow z-0"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-lime-400/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-20 text-center">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-3.5 py-1.5 bg-lime-400 text-black text-[10px] font-black uppercase tracking-widest rounded mb-8 font-mono shadow-[0_0_20px_rgba(204,255,0,0.15)]"
        >
          Hometown Gym • Lampasas, TX • Est. 2023
        </motion.div>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black italic uppercase leading-[0.85] tracking-tighter text-zinc-50"
        >
          DAY ONE <br />
          <span className="text-lime-400 font-black italic block mt-1">
            FAMILY FITNESS
          </span>
        </motion.h1>

        {/* Subtitle / Slogan */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-zinc-300 font-mono tracking-widest uppercase mt-6 max-w-3xl mx-auto"
        >
          &ldquo;{gymInfo.tagline}&rdquo;
        </motion.p>

        {/* Main description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-zinc-400 text-xs sm:text-sm md:text-base max-w-2xl mx-auto mt-4 font-sans leading-relaxed"
        >
          Small gym feel, heavy metal results. Featuring an exclusive outdoor training zone and premium indoor iron for bodybuilders, powerlifters, and beginners alike. 
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center mt-10"
        >
          <button
            onClick={onJoinNowClick}
            className="w-full sm:w-auto px-10 py-4.5 bg-lime-400 text-black font-black text-base uppercase skew-x-[-12deg] hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer shadow-[0_4px_20px_rgba(204,255,0,0.2)]"
          >
            <span className="block skew-x-[12deg] flex items-center justify-center gap-2">
              Join the Movement <ArrowRight className="w-5 h-5 transition-transform" />
            </span>
          </button>

          <button
            onClick={onBookFreeTrialClick}
            className="w-full sm:w-auto px-10 py-4.5 bg-transparent text-lime-400 border-2 border-lime-400 font-black text-base uppercase skew-x-[-12deg] hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer"
          >
            <span className="block skew-x-[12deg]">
              Book Free Trial
            </span>
          </button>
        </motion.div>

        {/* Features / Stats Dashboard */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-24 p-6 bg-zinc-900/60 border border-white/5 rounded-3xl backdrop-blur-md shadow-2xl shadow-lime-400/5"
        >
          <div className="flex flex-col items-center p-3 text-center border-r border-white/5 last:border-0 md:border-r">
            <div className="p-3 bg-lime-400/10 rounded-full text-lime-400 mb-2">
              <Star className="w-6 h-6 fill-lime-400 text-lime-400" />
            </div>
            <div className="font-display font-black text-2xl sm:text-3xl text-zinc-50 italic">4.8★</div>
            <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">53 Google Reviews</div>
          </div>

          <div className="flex flex-col items-center p-3 text-center border-none sm:border-r border-white/5 last:border-0 md:border-r">
            <div className="p-3 bg-lime-400/10 rounded-full text-lime-400 mb-2">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div className="font-display font-black text-2xl sm:text-3xl text-zinc-50 italic">16 Station</div>
            <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">Upgraded Cable System</div>
          </div>

          <div className="flex flex-col items-center p-3 text-center border-r border-white/5 last:border-0 md:border-r">
            <div className="p-3 bg-lime-400/10 rounded-full text-lime-400 mb-2">
              <Trophy className="w-6 h-6" />
            </div>
            <div className="font-display font-black text-2xl sm:text-3xl text-zinc-50 italic">Outdoor Yard</div>
            <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">Fresh-Air Training</div>
          </div>

          <div className="flex flex-col items-center p-3 text-center">
            <div className="p-3 bg-lime-400/10 rounded-full text-lime-400 mb-2">
              <Users className="w-6 h-6" />
            </div>
            <div className="font-display font-black text-2xl sm:text-3xl text-zinc-50 italic">Hometown</div>
            <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">No Contract Options</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
