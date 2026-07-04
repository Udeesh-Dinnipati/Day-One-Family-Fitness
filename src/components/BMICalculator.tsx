import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Scale, Activity, Flame, ChevronRight, Apple, Zap, RefreshCw } from 'lucide-react';

export default function BMICalculator() {
  const [unitSystem, setUnitSystem] = useState<'imperial' | 'metric'>('imperial');
  const [weight, setWeight] = useState<string>('165'); // lbs or kg
  const [heightFt, setHeightFt] = useState<string>('5');
  const [heightIn, setHeightIn] = useState<string>('9');
  const [heightCm, setHeightCm] = useState<string>('175');
  const [age, setAge] = useState<string>('26');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activityLevel, setActivityLevel] = useState<string>('1.55'); // active multiplier
  const [goal, setGoal] = useState<'cut' | 'recomp' | 'bulk'>('recomp');

  // Result States
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiClass, setBmiClass] = useState<string>('');
  const [bmiColor, setBmiColor] = useState<string>('');
  const [tdee, setTdee] = useState<number | null>(null);
  const [targetCalories, setTargetCalories] = useState<number | null>(null);
  const [macros, setMacros] = useState<{ protein: number; carbs: number; fats: number } | null>(null);

  const calculateFitness = (e: React.FormEvent) => {
    e.preventDefault();

    let weightKg = 0;
    let heightCmVal = 0;

    const wNum = parseFloat(weight);
    const ageNum = parseInt(age);

    if (isNaN(wNum) || isNaN(ageNum) || wNum <= 0 || ageNum <= 0) return;

    // Convert weights and heights
    if (unitSystem === 'imperial') {
      weightKg = wNum * 0.45359237;
      const ftNum = parseFloat(heightFt);
      const inNum = parseFloat(heightIn);
      const totalInches = (isNaN(ftNum) ? 0 : ftNum * 12) + (isNaN(inNum) ? 0 : inNum);
      heightCmVal = totalInches * 2.54;
    } else {
      weightKg = wNum;
      heightCmVal = parseFloat(heightCm);
    }

    if (isNaN(heightCmVal) || heightCmVal <= 0) return;

    // 1. BMI Calculation
    const heightM = heightCmVal / 100;
    const bmiVal = weightKg / (heightM * heightM);
    setBmi(Math.round(bmiVal * 10) / 10);

    // BMI Classification
    if (bmiVal < 18.5) {
      setBmiClass('Underweight');
      setBmiColor('text-blue-400 border-blue-500/20 bg-blue-500/5');
    } else if (bmiVal >= 18.5 && bmiVal < 25) {
      setBmiClass('Normal Weight (Optimal)');
      setBmiColor('text-lime-400 border-lime-500/20 bg-lime-500/5');
    } else if (bmiVal >= 25 && bmiVal < 30) {
      setBmiClass('Overweight');
      setBmiColor('text-amber-400 border-amber-500/20 bg-amber-500/5');
    } else {
      setBmiClass('Obese');
      setBmiColor('text-red-400 border-red-500/20 bg-red-500/5');
    }

    // 2. BMR (Mifflin-St Jeor Equation)
    let bmr = 0;
    if (gender === 'male') {
      bmr = (10 * weightKg) + (6.25 * heightCmVal) - (5 * ageNum) + 5;
    } else {
      bmr = (10 * weightKg) + (6.25 * heightCmVal) - (5 * ageNum) - 161;
    }

    // 3. TDEE
    const tdeeMultiplier = parseFloat(activityLevel);
    const tdeeVal = bmr * tdeeMultiplier;
    const roundedTdee = Math.round(tdeeVal);
    setTdee(roundedTdee);

    // 4. Target Calories based on Goal
    let calorieGoal = roundedTdee;
    if (goal === 'cut') calorieGoal = roundedTdee - 500;
    else if (goal === 'bulk') calorieGoal = roundedTdee + 350;
    
    setTargetCalories(calorieGoal);

    // 5. Macronutrients (Protein: 1.8g/kg recomp/bulk, 2.2g/kg cut. Fats: 25% of calories. Carbs: remaining)
    let proteinGrams = 0;
    if (goal === 'cut') {
      proteinGrams = Math.round(weightKg * 2.2);
    } else {
      proteinGrams = Math.round(weightKg * 1.8);
    }

    const fatCalories = calorieGoal * 0.25;
    const fatGrams = Math.round(fatCalories / 9);

    const proteinCalories = proteinGrams * 4;
    const remainingCalories = calorieGoal - (proteinCalories + fatCalories);
    const carbGrams = Math.round(remainingCalories / 4);

    setMacros({
      protein: proteinGrams,
      fats: fatGrams,
      carbs: Math.max(carbGrams, 30), // Minimum cap
    });
  };

  const handleReset = () => {
    setBmi(null);
    setTdee(null);
    setTargetCalories(null);
    setMacros(null);
    if (unitSystem === 'imperial') {
      setWeight('165');
    } else {
      setWeight('75');
    }
  };

  return (
    <section id="bmi-calculator" className="py-24 bg-zinc-950 border-t border-white/5 relative">
      <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-lime-400/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Fit Tools
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Fitness & <span className="text-lime-400">Calorie Calculator</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm sm:text-base">
            Enter your stats below to instantly measure your BMI, baseline metabolism, and target macronutrient recommendations to reach your body goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Form Side */}
          <div className="lg:col-span-5 bg-zinc-900 border border-white/5 p-6 md:p-8 rounded-3xl shadow-2xl">
            
            {/* Unit Selector */}
            <div className="flex gap-2 p-1 bg-zinc-950 rounded-xl border border-white/5 mb-6">
              <button
                type="button"
                onClick={() => {
                  setUnitSystem('imperial');
                  setWeight(unitSystem === 'metric' ? Math.round(parseFloat(weight) * 2.20462).toString() : '165');
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-mono tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                  unitSystem === 'imperial' ? 'bg-zinc-900 text-lime-400 font-bold' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Imperial (lbs / ft)
              </button>
              <button
                type="button"
                onClick={() => {
                  setUnitSystem('metric');
                  setWeight(unitSystem === 'imperial' ? Math.round(parseFloat(weight) * 0.453592).toString() : '75');
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-mono tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                  unitSystem === 'metric' ? 'bg-zinc-900 text-lime-400 font-bold' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Metric (kg / cm)
              </button>
            </div>

            <form onSubmit={calculateFitness} className="space-y-5">
              {/* Gender and Age */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3 text-zinc-100 text-sm outline-none transition-all"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Age (Years)</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                    min="12"
                    max="100"
                    className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2 px-3 text-zinc-100 text-sm outline-none transition-all"
                  />
                </div>
              </div>

              {/* Height Row */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Height</label>
                {unitSystem === 'imperial' ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        placeholder="Ft"
                        value={heightFt}
                        onChange={(e) => setHeightFt(e.target.value)}
                        required
                        min="3"
                        max="8"
                        className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2 px-3 pr-8 text-zinc-100 text-sm outline-none transition-all"
                      />
                      <span className="absolute right-3 text-xs text-zinc-500 font-mono">ft</span>
                    </div>
                    <div className="relative flex items-center">
                      <input
                        type="number"
                        placeholder="In"
                        value={heightIn}
                        onChange={(e) => setHeightIn(e.target.value)}
                        required
                        min="0"
                        max="11"
                        className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2 px-3 pr-8 text-zinc-100 text-sm outline-none transition-all"
                      />
                      <span className="absolute right-3 text-xs text-zinc-500 font-mono">in</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex items-center">
                    <input
                      type="number"
                      placeholder="Height"
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      required
                      min="90"
                      max="250"
                      className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2 px-3 pr-12 text-zinc-100 text-sm outline-none transition-all"
                    />
                    <span className="absolute right-3 text-xs text-zinc-500 font-mono">cm</span>
                  </div>
                )}
              </div>

              {/* Weight Row */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Weight ({unitSystem === 'imperial' ? 'lbs' : 'kg'})
                </label>
                <div className="relative flex items-center">
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                    min="40"
                    max="500"
                    className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2 px-3 pr-12 text-zinc-100 text-sm outline-none transition-all"
                  />
                  <span className="absolute right-3 text-xs text-zinc-500 font-mono">
                    {unitSystem === 'imperial' ? 'lbs' : 'kg'}
                  </span>
                </div>
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Weekly Activity</label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3 text-zinc-100 text-sm outline-none transition-all"
                >
                  <option value="1.2">Sedentary (No formal exercise)</option>
                  <option value="1.375">Lightly Active (Stretching / Light workouts 1-2 days/wk)</option>
                  <option value="1.55">Moderately Active (Hard lifting 3-4 days/wk)</option>
                  <option value="1.725">Very Active (Heavy training 5-6 days/wk)</option>
                  <option value="1.9">Elite Athlete (Heavy lifting twice a day / physical job)</option>
                </select>
              </div>

              {/* Goal Selection */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Your Body Goal</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: 'cut', label: 'Fat Loss (Cut)', desc: '-500 cal' },
                    { val: 'recomp', label: 'Maintain (Recomp)', desc: '0 cal' },
                    { val: 'bulk', label: 'Build Muscle (Bulk)', desc: '+350 cal' }
                  ].map((g) => (
                    <button
                      key={g.val}
                      type="button"
                      onClick={() => setGoal(g.val as any)}
                      className={`py-2 px-1 border rounded-xl text-center transition-all cursor-pointer ${
                        goal === g.val
                          ? 'border-lime-400 bg-lime-400/5 text-lime-400 font-bold'
                          : 'border-white/5 hover:border-white/10 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider">{g.label.split(' ')[0]}</div>
                      <div className="text-[9px] text-zinc-500 mt-0.5">{g.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate Button */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-3 bg-zinc-950 border border-white/5 hover:border-lime-400/20 hover:text-zinc-200 text-zinc-500 rounded-xl flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                  title="Reset Calculator"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 bg-lime-400 hover:bg-lime-300 text-zinc-950 font-display font-black uppercase tracking-widest text-xs rounded-xl shadow-[0_4px_15px_rgba(204,255,0,0.2)] active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Calculate My Stats <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          </div>

          {/* Results Side */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between">
            {bmi !== null ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 h-full"
              >
                {/* Result Cards Top */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* BMI Card */}
                  <div className="bg-zinc-900 border border-white/5 p-5 rounded-3xl flex items-center gap-4 shadow-xl">
                    <div className="p-3 bg-lime-400/10 text-lime-400 rounded-2xl shrink-0 border border-lime-400/10">
                      <Scale className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block font-bold">Your Calculated BMI</span>
                      <div className="text-3xl font-display font-black text-zinc-50 mt-1 italic">{bmi}</div>
                      <span className={`inline-block text-[10px] font-mono uppercase px-2.5 py-0.5 border rounded mt-1.5 ${bmiColor}`}>
                        {bmiClass}
                      </span>
                    </div>
                  </div>

                  {/* Calories Target Card */}
                  <div className="bg-zinc-900 border border-white/5 p-5 rounded-3xl flex items-center gap-4 shadow-xl">
                    <div className="p-3 bg-lime-400/10 text-lime-400 rounded-2xl shrink-0 border border-lime-400/10">
                      <Flame className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block font-bold">Daily Calories Target</span>
                      <div className="text-3xl font-display font-black text-lime-400 mt-1 italic">{targetCalories} kcal</div>
                      <span className="text-[10px] text-zinc-500 block font-mono uppercase tracking-wider mt-2">
                        TDEE Maintenance: <strong className="text-zinc-400">{tdee} cal/day</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Macromutrients Split Recommendations */}
                {macros && (
                  <div className="bg-zinc-900 border border-white/5 p-6 rounded-3xl shadow-xl">
                    <div className="flex items-center gap-2 mb-4">
                      <Apple className="w-5 h-5 text-lime-400" />
                      <h4 className="text-sm font-mono uppercase tracking-widest text-zinc-200 font-bold">Recommended Daily Macromutrients</h4>
                    </div>
                    
                    <div className="space-y-4">
                      {/* Protein */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1.5 uppercase tracking-wide">
                          <span className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-lime-400"></span>
                            Protein (Muscle Repair)
                          </span>
                          <span className="font-bold text-zinc-50">{macros.protein}g <span className="text-zinc-500">({macros.protein * 4} kcal)</span></span>
                        </div>
                        <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden">
                          <div className="bg-lime-400 h-full rounded-full" style={{ width: `${Math.min(100, (macros.protein * 4 / (targetCalories || 2000)) * 100)}%` }}></div>
                        </div>
                      </div>

                      {/* Carbs */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1.5 uppercase tracking-wide">
                          <span className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-amber-400"></span>
                            Carbohydrates (Performance Fuel)
                          </span>
                          <span className="font-bold text-zinc-50">{macros.carbs}g <span className="text-zinc-500">({macros.carbs * 4} kcal)</span></span>
                        </div>
                        <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden">
                          <div className="bg-amber-400 h-full rounded-full" style={{ width: `${Math.min(100, (macros.carbs * 4 / (targetCalories || 2000)) * 100)}%` }}></div>
                        </div>
                      </div>

                      {/* Fats */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-zinc-300 mb-1.5 uppercase tracking-wide">
                          <span className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-teal-400"></span>
                            Healthy Fats (Hormone Health)
                          </span>
                          <span className="font-bold text-zinc-50">{macros.fats}g <span className="text-zinc-500">({macros.fats * 9} kcal)</span></span>
                        </div>
                        <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden">
                          <div className="bg-teal-400 h-full rounded-full" style={{ width: `${Math.min(100, (macros.fats * 9 / (targetCalories || 2000)) * 100)}%` }}></div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 p-3.5 bg-zinc-950 border border-white/5 rounded-2xl text-xs text-zinc-400 leading-relaxed font-sans">
                      💡 <strong>Diet Tip:</strong> Prioritize whole food nutrition. Consume high-quality lean protein sources like chicken breast, eggs, or plant-protein, complex slow-release carbohydrates, and healthy fats from avocados, nuts, or fish oil. Keep hydrated!
                    </div>
                  </div>
                )}

                {/* Sign up Promo hook */}
                <div className="bg-zinc-900 border border-white/10 p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                  <div>
                    <h5 className="text-sm font-display font-black text-zinc-100 uppercase italic tracking-tight">Need a custom training and nutrition protocol?</h5>
                    <p className="text-xs text-zinc-400 mt-1 font-sans">Book a free physical mapping and barbell trial session with our coaches at Day One.</p>
                  </div>
                  <a
                    href="#contact"
                    className="px-5 py-2.5 bg-lime-400 hover:bg-lime-300 text-zinc-950 font-display text-[10px] font-black uppercase tracking-widest rounded-lg transition-all shrink-0 cursor-pointer text-center"
                  >
                    Claim Free Mapping
                  </a>
                </div>

              </motion.div>
            ) : (
              <div className="bg-zinc-900/30 border border-white/5 border-dashed rounded-3xl flex flex-col items-center justify-center p-8 text-center h-full min-h-[300px]">
                <div className="p-4 bg-zinc-900 rounded-full border border-white/5 text-lime-400 mb-4 animate-bounce">
                  <Activity className="w-8 h-8" />
                </div>
                <h4 className="text-zinc-300 font-display font-black italic uppercase tracking-wider text-lg">Enter your metrics to generate targets</h4>
                <p className="text-zinc-500 text-xs font-sans max-w-sm mt-2">
                  Our algorithm will process your height, weight, daily movement intensity, and desired physical objectives to build your macro and calorie dashboard.
                </p>
                
                {/* Visual Placeholder Gauge */}
                <div className="flex gap-2.5 mt-6">
                  <span className="w-10 h-1.5 rounded-full bg-zinc-800"></span>
                  <span className="w-10 h-1.5 rounded-full bg-zinc-800"></span>
                  <span className="w-10 h-1.5 rounded-full bg-zinc-800"></span>
                  <span className="w-10 h-1.5 rounded-full bg-zinc-800"></span>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
