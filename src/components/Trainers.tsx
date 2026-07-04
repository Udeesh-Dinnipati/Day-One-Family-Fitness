import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Quote, Flame, Heart } from 'lucide-react';
import { trainers } from '../data';

interface TrainersProps {
  onBookTrainerClick: (trainerName: string) => void;
}

export default function Trainers({ onBookTrainerClick }: TrainersProps) {
  return (
    <section id="trainers" className="py-24 bg-zinc-950 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-zinc-950 z-0"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Expert Coaches
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Meet the <span className="text-lime-400">Day One Coaches</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm sm:text-base">
            Our trainers aren't just here to count repetitions. They are dedicated professionals focused on mechanics, customized recovery, and helping you start your journey right.
          </p>
        </div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {trainers.map((trainer, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={trainer.id}
              className="bg-zinc-900 border border-white/5 rounded-3xl overflow-hidden hover:border-lime-400/30 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-lime-400/5"
            >
              <div>
                {/* Image Container with Hover Effect */}
                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950">
                  <img
                    src={trainer.imageUrl}
                    alt={trainer.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-zinc-900/20 z-10"></div>

                  {/* Hover Quote Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5 z-20 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-zinc-950 via-zinc-900/95 to-transparent">
                    <Quote className="w-6 h-6 text-lime-400 mb-2 rotate-180" />
                    <p className="text-xs text-zinc-300 italic font-sans leading-relaxed">
                      &ldquo;{trainer.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Trainer Meta Info */}
                <div className="p-6">
                  <span className="text-[10px] font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-2.5 py-1 rounded font-bold border border-lime-400/10">
                    {trainer.role}
                  </span>
                  
                  <h3 className="text-2xl font-display font-black italic uppercase text-zinc-100 mt-3 tracking-tight">
                    {trainer.name}
                  </h3>
                  
                  <p className="text-zinc-400 text-xs font-sans mt-2 leading-relaxed">
                    {trainer.bio}
                  </p>

                  {/* Specialities Tags */}
                  <div className="mt-5">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">Specialties:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {trainer.specialities.map((spec, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-mono bg-zinc-950 border border-white/5 text-zinc-300 px-2.5 py-1 rounded"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0 mt-2">
                <button
                  onClick={() => onBookTrainerClick(trainer.name)}
                  className="w-full py-3 bg-zinc-950 hover:bg-lime-400 text-lime-400 hover:text-black font-display font-black uppercase tracking-wider text-xs border border-white/5 hover:border-lime-400 rounded-xl transition-all duration-300 cursor-pointer active:scale-95 flex items-center justify-center gap-1.5"
                >
                  Book Session with {trainer.name.split(' ')[1]}
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Local Advantage Banner */}
        <div className="mt-16 bg-zinc-900 border border-white/5 rounded-3xl p-6 md:p-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 shadow-2xl shadow-lime-400/5">
          <div className="p-4 bg-lime-400/10 text-lime-400 rounded-2xl shrink-0 border border-lime-400/10">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-display font-black text-zinc-50 uppercase tracking-tight italic">Family Owned & Operated</h4>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
              Unlike commercial franchise gyms where you are just a barcode number, Day One Family Fitness is a community hub. Our coaches live in Lampasas, care about your joint longevity, and are committed to maintaining a clean, welcoming environment.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
