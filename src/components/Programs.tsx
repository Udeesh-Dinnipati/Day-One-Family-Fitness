import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Wind, Zap, Flame, Sun, Dumbbell, ArrowRight, Check } from 'lucide-react';
import { classPrograms } from '../data';
import { ClassProgram } from '../types';

// Map icon name strings to Lucide components
const iconMap: Record<string, React.ComponentType<any>> = {
  Compass,
  Wind,
  Zap,
  Flame,
  Sun,
  Dumbbell,
};

interface ProgramsProps {
  onSelectCategory: (category: string) => void;
  onBookClassClick: (className: string) => void;
}

export default function Programs({ onSelectCategory, onBookClassClick }: ProgramsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'strength' | 'conditioning' | 'flexibility' | 'powerlifting'>('all');

  const categories = [
    { value: 'all', label: 'All Programs' },
    { value: 'flexibility', label: 'Recovery & Stretch' },
    { value: 'strength', label: 'Indoor Strength' },
    { value: 'powerlifting', label: 'Powerlifting' },
    { value: 'conditioning', label: 'Outdoor Tactical' },
  ];

  const filteredPrograms = activeTab === 'all' 
    ? classPrograms 
    : classPrograms.filter(p => p.category === activeTab);

  return (
    <section id="programs" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-lime-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Our Offerings
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Forged in Iron. <span className="text-lime-400">Refined in Recovery.</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm sm:text-base">
            We cover every angle of your training life. Explore our specialty restorative stretching, professional barbell setups, and fresh-air outdoor playground.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setActiveTab(cat.value as any);
                onSelectCategory(cat.value);
              }}
              className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === cat.value
                  ? 'bg-lime-400 text-zinc-950 font-black shadow-[0_4px_15px_rgba(204,255,0,0.25)]'
                  : 'bg-zinc-900 text-zinc-400 border border-white/5 hover:text-zinc-50 hover:border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program, index) => {
              const IconComponent = iconMap[program.iconName] || Dumbbell;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  key={program.id}
                  className="bg-zinc-900 border border-white/5 rounded-3xl p-6 hover:border-lime-400/30 transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:shadow-lime-400/5 relative overflow-hidden"
                >
                  {/* Category Accent Stripe */}
                  <div className={`absolute top-0 left-0 w-1.5 h-full ${
                    program.category === 'flexibility' ? 'bg-teal-500' :
                    program.category === 'powerlifting' ? 'bg-red-500' :
                    program.category === 'conditioning' ? 'bg-amber-500' : 'bg-lime-400'
                  }`}></div>

                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-5 pl-2">
                      <div className={`p-3 rounded-xl ${
                        program.category === 'flexibility' ? 'bg-teal-500/10 text-teal-400' :
                        program.category === 'powerlifting' ? 'bg-red-500/10 text-red-400' :
                        program.category === 'conditioning' ? 'bg-amber-500/10 text-amber-400' : 'bg-lime-400/10 text-lime-400'
                      }`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase bg-zinc-950 px-2.5 py-1 rounded border border-white/5">
                        {program.category}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-display font-black text-zinc-100 pl-2 group-hover:text-lime-400 transition-colors duration-300 uppercase italic tracking-tight">
                      {program.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-sans mt-3 pl-2 leading-relaxed">
                      {program.description}
                    </p>

                    {/* Benefits List */}
                    <ul className="mt-5 space-y-2 pl-2">
                      {program.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <Check className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 pl-2 pt-4 border-t border-white/5 flex items-center justify-between">
                    <button
                      onClick={() => onBookClassClick(program.name)}
                      className="text-xs font-mono tracking-wider text-lime-400 uppercase flex items-center gap-1.5 hover:text-lime-300 cursor-pointer"
                    >
                      Book Trial Spot <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    
                    <a
                      href="#timetable"
                      className="text-xs text-zinc-500 hover:text-zinc-300 font-sans transition-colors duration-200"
                    >
                      View Schedule
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
        
        {/* Additional Custom Info callout regarding Upgrade & Yard */}
        <div className="mt-16 bg-zinc-900 border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-lime-400/5">
          <div className="max-w-2xl">
            <h4 className="text-lg md:text-xl font-display font-black text-zinc-50 flex items-center gap-2 italic uppercase tracking-tight">
              <span className="flex h-2.5 w-2.5 rounded-full bg-lime-400 animate-pulse"></span>
              The Green Machine & Outdoor Zone Upgrades!
            </h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              We have recently upgraded from a standard 6-station cable system to a massive <strong className="text-zinc-200">16-station professional cable tower</strong>. Combined with our customized outdoor heavy-carrying yard, Day One offers Lampasas training freedom unmatched by any standard corporate chain.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-lime-400 font-mono text-xs uppercase tracking-wider rounded-xl border border-white/5 transition-colors duration-200"
          >
            Come Visit Us Today
          </a>
        </div>

      </div>
    </section>
  );
}
