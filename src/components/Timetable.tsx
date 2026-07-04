import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, User, Award, Flame, Zap, Sparkles } from 'lucide-react';
import { weeklySchedule } from '../data';
import { ScheduleItem } from '../types';

interface TimetableProps {
  selectedCategoryFromProps: string;
  onBookClassClick: (className: string) => void;
}

type DayFilter = 'All' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export default function Timetable({ selectedCategoryFromProps, onBookClassClick }: TimetableProps) {
  const [selectedDay, setSelectedDay] = useState<DayFilter>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const days: DayFilter[] = ['All', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const categories = ['All', 'flexibility', 'powerlifting', 'conditioning', 'strength'];

  // Handle synchronized filtering from category click in parent, if any
  React.useEffect(() => {
    if (selectedCategoryFromProps && selectedCategoryFromProps !== 'all') {
      setSelectedCategory(selectedCategoryFromProps);
    } else if (selectedCategoryFromProps === 'all') {
      setSelectedCategory('All');
    }
  }, [selectedCategoryFromProps]);

  const filteredSchedule = weeklySchedule.filter(item => {
    const dayMatch = selectedDay === 'All' || item.day === selectedDay;
    const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
    return dayMatch && catMatch;
  });

  return (
    <section id="timetable" className="py-24 bg-zinc-950 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 to-[#050505] z-0"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Gym Schedule
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Interactive <span className="text-lime-400">Class Timetable</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm">
            Pick a session that fits your goals. Click on any class to book your spot instantly. Note that our stretch recovery sessions are held in the evening.
          </p>
        </div>

        {/* Day Filters */}
        <div className="flex flex-wrap justify-center gap-1.5 md:gap-2 mb-8 bg-zinc-950/80 p-2 rounded-2xl border border-white/5 max-w-4xl mx-auto">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3.5 py-2 rounded-lg font-display text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedDay === day
                  ? 'bg-lime-400 text-zinc-950 font-black shadow-lg shadow-lime-400/10'
                  : 'bg-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-zinc-800 text-lime-400 border border-lime-400/30'
                  : 'bg-transparent text-zinc-500 border border-white/5 hover:text-zinc-350'
              }`}
            >
              {cat === 'All' ? 'All Types' : cat}
            </button>
          ))}
        </div>

        {/* Timetable List Grid */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {filteredSchedule.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {filteredSchedule.map((item, index) => (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-5 bg-zinc-900 border border-white/5 hover:border-lime-400/20 rounded-2xl transition-all duration-300 group shadow-lg"
                  >
                    {/* Time Slot */}
                    <div className="md:col-span-3 flex items-center gap-3">
                      <div className="p-2.5 bg-zinc-950 text-lime-400 rounded-lg group-hover:bg-lime-400/10 group-hover:text-lime-300 transition-colors border border-white/5">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-zinc-50 font-display font-black italic text-sm block tracking-wide uppercase">
                          {item.time}
                        </span>
                        <span className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest block mt-0.5">
                          {item.day}
                        </span>
                      </div>
                    </div>

                    {/* Class Details */}
                    <div className="md:col-span-4 pl-0 md:pl-4">
                      <h4 className="text-base font-display font-black text-zinc-100 group-hover:text-lime-400 transition-colors uppercase italic tracking-tight">
                        {item.className}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`inline-block w-2 h-2 rounded-full ${
                          item.category === 'flexibility' ? 'bg-teal-500' :
                          item.category === 'powerlifting' ? 'bg-red-500' :
                          item.category === 'conditioning' ? 'bg-amber-500' : 'bg-lime-400'
                        }`}></span>
                        <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    {/* Trainer */}
                    <div className="md:col-span-2 flex items-center gap-2 text-zinc-300 text-sm">
                      <User className="w-4 h-4 text-zinc-500 shrink-0" />
                      <span className="font-mono text-xs text-zinc-400">{item.trainer}</span>
                    </div>

                    {/* Intensity Meter */}
                    <div className="md:col-span-1.5 flex items-center gap-1.5">
                      {item.intensity === 'Low' && (
                        <span className="text-[10px] font-mono tracking-widest text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 rounded uppercase">
                          Low
                        </span>
                      )}
                      {item.intensity === 'Medium' && (
                        <span className="text-[10px] font-mono tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase">
                          Med
                        </span>
                      )}
                      {item.intensity === 'High' && (
                        <span className="text-[10px] font-mono tracking-widest text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded uppercase inline-flex items-center gap-0.5">
                          <Flame className="w-3 h-3 fill-red-500/10" /> High
                        </span>
                      )}
                    </div>

                    {/* Action */}
                    <div className="md:col-span-1.5 flex justify-end">
                      <button
                        onClick={() => onBookClassClick(item.className)}
                        className="w-full md:w-auto px-4 py-2 bg-zinc-950 text-lime-400 group-hover:bg-lime-400 group-hover:text-zinc-950 font-display text-xs font-black uppercase tracking-wider rounded-xl border border-white/5 group-hover:border-lime-400 transition-all duration-300 cursor-pointer active:scale-95"
                      >
                        Book Spot
                      </button>
                    </div>

                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 bg-zinc-900 border border-white/5 rounded-3xl shadow-xl"
              >
                <Sparkles className="w-10 h-10 text-zinc-600 mx-auto mb-4" />
                <h4 className="text-zinc-300 font-display font-black italic uppercase tracking-tight">No specialized scheduled classes for these filters.</h4>
                <p className="text-zinc-500 text-xs font-sans mt-1">Our gym is open for regular indoor & outdoor self-guided training during these hours.</p>
                <button
                  onClick={() => { setSelectedDay('All'); setSelectedCategory('All'); }}
                  className="mt-4 text-xs font-mono tracking-wider text-lime-400 uppercase hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Closed Hours Note */}
        <div className="text-center mt-10">
          <p className="text-xs text-zinc-500 font-sans">
            * Members enjoy optional 24/7 keycard entry. Supervised staff hours vary. Please see our <a href="#hours" className="text-lime-400 hover:underline">open hours section</a> for staffing details.
          </p>
        </div>

      </div>
    </section>
  );
}
