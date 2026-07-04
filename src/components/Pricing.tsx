import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, Sparkles, HelpCircle, DollarSign, Dumbbell } from 'lucide-react';
import { pricingPlans } from '../data';

interface PricingProps {
  onPlanSelect: (planName: string) => void;
}

export default function Pricing({ onPlanSelect }: PricingProps) {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [customMembers, setCustomMembers] = useState<number>(1);
  const [includeKeycard, setIncludeKeycard] = useState<boolean>(true);
  const [includeClasses, setIncludeClasses] = useState<boolean>(false);

  // Calculate Custom Plan Live
  const getCustomTotal = () => {
    let base = 39;
    if (customMembers === 2) base = 69; // Family combo
    else if (customMembers === 3) base = 89;
    else if (customMembers >= 4) base = 89 + (customMembers - 3) * 15;

    let total = base;
    if (includeKeycard) total += 5 * customMembers;
    if (includeClasses) total += 10 * customMembers;

    // Apply annual discount if selected
    if (billingPeriod === 'annual') {
      total = Math.round(total * 0.85); // 15% off
    }
    return total;
  };

  return (
    <section id="pricing" className="py-24 bg-zinc-950 border-t border-white/5 relative">
      <div className="absolute top-20 left-1/3 w-96 h-96 bg-lime-400/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Simple Rates
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Transparent <span className="text-lime-400">Membership Plans</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm sm:text-base">
            No signup traps, no high-pressure sales, and no hidden maintenance fees. Pick a straightforward option or customize a plan that fits your family perfectly.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-xs font-mono uppercase tracking-wider ${billingPeriod === 'monthly' ? 'text-lime-400 font-bold' : 'text-zinc-500'}`}>Month-to-Month</span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
              className="w-12 h-6 bg-zinc-900 border border-white/10 rounded-full relative p-0.5 transition-colors cursor-pointer"
            >
              <div className={`w-4.5 h-4.5 bg-lime-400 rounded-full transition-transform ${billingPeriod === 'annual' ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
            <span className={`text-xs font-mono uppercase tracking-wider ${billingPeriod === 'annual' ? 'text-lime-400 font-bold' : 'text-zinc-500'} flex items-center gap-1.5`}>
              Annual <span className="text-[10px] bg-lime-400/10 text-lime-400 px-2 py-0.5 rounded border border-lime-400/20 font-bold">Save 15%</span>
            </span>
          </div>
        </div>

        {/* Core Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch mb-20">
          {pricingPlans.map((plan, index) => {
            // Apply annual multiplier to prices if not day-pass
            const basePrice = parseInt(plan.price.replace('$', ''));
            const calculatedPrice = (plan.id === 'day-pass' || billingPeriod === 'monthly')
              ? basePrice
              : Math.round(basePrice * 0.85);

            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={plan.id}
                className={`bg-zinc-900 border rounded-3xl p-8 flex flex-col justify-between relative group hover:border-lime-400/30 transition-all duration-300 ${
                  plan.isPopular ? 'border-lime-400 shadow-[0_8px_30px_rgba(204,255,0,0.15)] scale-105 z-10' : 'border-white/5'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-6 px-3.5 py-1 bg-lime-400 text-zinc-950 text-[10px] font-mono font-black tracking-widest uppercase rounded">
                    {plan.badge}
                  </span>
                )}

                <div>
                  {/* Card Title & Cost */}
                  <span className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest block font-bold">{plan.name}</span>
                  <div className="flex items-baseline gap-1 mt-3 mb-4">
                    <span className="text-4xl md:text-5xl font-display font-black text-zinc-50 italic">${calculatedPrice}</span>
                    <span className="text-zinc-500 font-mono text-xs">/ {plan.id === 'day-pass' ? 'visit' : 'month'}</span>
                  </div>
                  <p className="text-zinc-400 text-xs font-sans mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  <hr className="border-white/5 mb-6" />

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button
                  onClick={() => onPlanSelect(`${plan.name} (${billingPeriod})`)}
                  className={`w-full py-3.5 rounded-xl font-display text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer active:scale-95 flex items-center justify-center gap-2 ${
                    plan.isPopular
                      ? 'bg-lime-400 text-zinc-950 shadow-[0_4px_15px_rgba(204,255,0,0.25)]'
                      : 'bg-zinc-950 hover:bg-zinc-800 text-lime-400 border border-white/5 hover:border-lime-400/20'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Plan Estimator Widget */}
        <div className="max-w-4xl mx-auto bg-zinc-900 border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden shadow-lime-400/5">
          <div className="absolute top-0 right-0 p-8 text-zinc-800/10 -rotate-12 pointer-events-none">
            <Dumbbell className="w-48 h-48" />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Custom Sliders Side */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-2.5 py-1 rounded border border-lime-400/20 font-bold">
                  Interactive Estimator
                </span>
                <h3 className="text-2xl font-display font-black text-zinc-50 uppercase tracking-tight mt-3 italic">
                  Build Your Custom Family Package
                </h3>
                <p className="text-zinc-400 text-xs font-sans mt-1">
                  Adjust the settings below to immediately project a customized combo price for your entire household.
                </p>
              </div>

              {/* Members Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono text-zinc-300 mb-2 uppercase tracking-wide">
                  <span>Number of Family Members</span>
                  <span className="text-lime-400 font-black text-sm">{customMembers} {customMembers === 1 ? 'Person' : 'People'}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={customMembers}
                  onChange={(e) => setCustomMembers(parseInt(e.target.value))}
                  className="w-full accent-lime-400 h-2 bg-zinc-950 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-zinc-500 font-mono mt-1.5 uppercase tracking-widest">
                  <span>1 (Single)</span>
                  <span>2 (Combo)</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6+</span>
                </div>
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                {/* 24/7 Keycard Entry */}
                <label className="flex items-start gap-3 p-3.5 bg-zinc-950 rounded-2xl border border-white/5 cursor-pointer hover:border-lime-400/20 transition-all">
                  <input
                    type="checkbox"
                    checked={includeKeycard}
                    onChange={(e) => setIncludeKeycard(e.target.checked)}
                    className="mt-1 accent-lime-400 h-4.5 w-4.5"
                  />
                  <div>
                    <span className="block text-xs font-display font-black text-zinc-200 uppercase italic tracking-tight">24/7 Keycard Access</span>
                    <span className="text-[10px] text-zinc-500 block font-mono mt-0.5">+$5 / member / mo</span>
                  </div>
                </label>

                {/* Premium Stretch Recovery Bundle */}
                <label className="flex items-start gap-3 p-3.5 bg-zinc-950 rounded-2xl border border-white/5 cursor-pointer hover:border-lime-400/20 transition-all">
                  <input
                    type="checkbox"
                    checked={includeClasses}
                    onChange={(e) => setIncludeClasses(e.target.checked)}
                    className="mt-1 accent-lime-400 h-4.5 w-4.5"
                  />
                  <div>
                    <span className="block text-xs font-display font-black text-zinc-200 uppercase italic tracking-tight">Stretch recovery pack</span>
                    <span className="text-[10px] text-zinc-500 block font-mono mt-0.5">+$10 / member / mo</span>
                  </div>
                </label>

              </div>
            </div>

            {/* Price Output Side */}
            <div className="md:col-span-5 bg-zinc-950 border border-white/5 p-6 rounded-2xl text-center flex flex-col justify-between h-full min-h-[220px]">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold block">Estimated Total Cost</span>
                
                <div className="flex items-baseline justify-center gap-0.5 mt-4">
                  <span className="text-xs font-mono text-lime-400">$</span>
                  <span className="text-5xl md:text-6xl font-display font-black text-lime-400 italic">{getCustomTotal()}</span>
                  <span className="text-xs font-mono text-zinc-500">/ mo</span>
                </div>

                <div className="text-[10px] text-zinc-400 font-sans mt-3 px-2 leading-relaxed">
                  Plan includes full indoor & outdoor yard access for <strong className="text-zinc-200">{customMembers} {customMembers === 1 ? 'member' : 'members'}</strong>. 
                  {billingPeriod === 'annual' && <span className="text-emerald-400 block font-bold mt-1 uppercase tracking-wide">15% upfront discount applied!</span>}
                </div>
              </div>

              <button
                onClick={() => onPlanSelect(`Custom Plan: ${customMembers} Members, Keycard: ${includeKeycard}, Classes: ${includeClasses} (${billingPeriod})`)}
                className="w-full py-3.5 bg-lime-400 hover:bg-lime-300 text-zinc-950 font-display text-xs font-black uppercase tracking-wider rounded-xl mt-6 shadow-[0_4px_15px_rgba(204,255,0,0.2)] cursor-pointer active:scale-95 transition-all"
              >
                Request Custom Quote
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
