import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, Flame, Scale, User, Dumbbell, ShieldAlert, Check } from 'lucide-react';

type TabType = 'bmi' | 'calorie';

export default function FitnessTools() {
  const [activeTab, setActiveTab] = useState<TabType>('bmi');

  // BMI State
  const [bmiWeight, setBmiWeight] = useState<string>('75');
  const [bmiHeight, setBmiHeight] = useState<string>('175');

  // Calorie State
  const [calWeight, setCalWeight] = useState<string>('75');
  const [calHeight, setCalHeight] = useState<string>('175');
  const [calAge, setCalAge] = useState<string>('28');
  const [calGender, setCalGender] = useState<'male' | 'female'>('male');
  const [calActivity, setCalActivity] = useState<string>('1.55'); // default active multiplier

  // BMI Calculation
  const bmiResult = useMemo(() => {
    const w = parseFloat(bmiWeight);
    const h = parseFloat(bmiHeight) / 100; // in meters
    if (isNaN(w) || isNaN(h) || h <= 0 || w <= 0) return null;

    const bmi = w / (h * h);
    let category = '';
    let advice = '';
    let color = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      advice = 'Focus on highly anabolic hypercaloric dietary plans and heavy compound lifts at Titan Elite to safely gain lean mass.';
      color = 'text-yellow-500';
    } else if (bmi < 25) {
      category = 'Normal Range';
      advice = 'Superb body composition. Optimize performance, explosive strength, and cardiac metabolic efficiency under our coaches.';
      color = 'text-brand-blue-bright';
    } else if (bmi < 30) {
      category = 'Overweight';
      advice = 'Perfect candidate for Metabolic Recomposition. A custom macro plan combined with HIIT & lifting will safely torch fat.';
      color = 'text-orange-500';
    } else {
      category = 'Obese';
      advice = 'Immediate lifestyle intervention recommended. Consult Vikram or Ananya for specialized lower-impact joint-safe resistance coaching.';
      color = 'text-red-500';
    }

    return {
      value: parseFloat(bmi.toFixed(1)),
      category,
      advice,
      color,
    };
  }, [bmiWeight, bmiHeight]);

  // Daily Calorie Calculation (Mifflin-St Jeor Equation)
  const calorieResult = useMemo(() => {
    const w = parseFloat(calWeight);
    const h = parseFloat(calHeight);
    const a = parseFloat(calAge);
    const mult = parseFloat(calActivity);

    if (isNaN(w) || isNaN(h) || isNaN(a) || w <= 0 || h <= 0 || a <= 0) return null;

    // BMR Base
    let bmr = 0;
    if (calGender === 'male') {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const tdee = Math.round(bmr * mult);
    const fatLoss = Math.round(tdee - 500);
    const muscleGain = Math.round(tdee + 400);

    return {
      bmr: Math.round(bmr),
      tdee,
      fatLoss,
      muscleGain,
    };
  }, [calWeight, calHeight, calAge, calGender, calActivity]);

  return (
    <section id="tools" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative Blur elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-blue/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
            Titan Labs
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
            Diagnostic Biomarker Calculators
          </h2>
          <div className="w-16 h-[2px] bg-brand-blue-bright mx-auto mb-6 shadow-[0_0_8px_#3b82f6]" />
          <p className="text-gray-400 text-sm sm:text-base font-light">
            Kickstart your athletic transformation by measuring your baseline statistics with our clinical-grade formulation tools.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="max-w-4xl mx-auto">
          {/* Tab Selection */}
          <div className="flex border-b border-white/5 mb-8">
            <button
              id="tab-bmi"
              onClick={() => setActiveTab('bmi')}
              className={`flex-1 py-4 text-center font-display uppercase tracking-widest text-xs sm:text-sm font-semibold flex items-center justify-center space-x-2.5 transition-colors border-b-2 cursor-pointer ${
                activeTab === 'bmi'
                  ? 'border-brand-blue-bright text-white bg-brand-blue/5'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <Scale className="w-4 h-4 text-brand-blue-bright" />
              <span>BMI Indicator</span>
            </button>
            <button
              id="tab-calorie"
              onClick={() => setActiveTab('calorie')}
              className={`flex-1 py-4 text-center font-display uppercase tracking-widest text-xs sm:text-sm font-semibold flex items-center justify-center space-x-2.5 transition-colors border-b-2 cursor-pointer ${
                activeTab === 'calorie'
                  ? 'border-brand-blue-bright text-white bg-brand-blue/5'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <Flame className="w-4 h-4 text-brand-blue-bright" />
              <span>Daily Calorie Needs</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'bmi' ? (
              <motion.div
                key="bmi"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
              >
                {/* BMI Form Input */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5">
                  <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center space-x-2">
                    <Calculator className="w-4 h-4 text-brand-blue-bright" />
                    <span>Enter Your Biometrics</span>
                  </h3>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="bmi-weight-input" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                        Body Weight (kg)
                      </label>
                      <input
                        id="bmi-weight-input"
                        type="number"
                        value={bmiWeight}
                        onChange={(e) => setBmiWeight(e.target.value)}
                        placeholder="75"
                        className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-4 py-3 text-white text-sm font-sans transition-all duration-300"
                      />
                    </div>

                    <div>
                      <label htmlFor="bmi-height-input" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                        Stature / Height (cm)
                      </label>
                      <input
                        id="bmi-height-input"
                        type="number"
                        value={bmiHeight}
                        onChange={(e) => setBmiHeight(e.target.value)}
                        placeholder="175"
                        className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-4 py-3 text-white text-sm font-sans transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* BMI Result Details */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 h-full flex flex-col justify-between">
                  {bmiResult ? (
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">Your Diagnostic Output</span>
                      <div className="flex items-baseline space-x-3 mb-4">
                        <span className="font-display text-5xl sm:text-6xl font-black text-white tracking-tight">
                          {bmiResult.value}
                        </span>
                        <span className={`font-mono text-xs uppercase tracking-widest font-semibold ${bmiResult.color}`}>
                          {bmiResult.category}
                        </span>
                      </div>

                      {/* Diagnostic status line */}
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-6 flex">
                        <div className={`h-full ${bmiResult.value < 18.5 ? 'bg-yellow-500 w-[20%]' : 'bg-transparent w-[20%]'}`} />
                        <div className={`h-full ${bmiResult.value >= 18.5 && bmiResult.value < 25 ? 'bg-brand-blue-bright w-[30%]' : 'bg-transparent w-[30%]'}`} />
                        <div className={`h-full ${bmiResult.value >= 25 && bmiResult.value < 30 ? 'bg-orange-500 w-[30%]' : 'bg-transparent w-[30%]'}`} />
                        <div className={`h-full ${bmiResult.value >= 30 ? 'bg-red-500 w-[20%]' : 'bg-transparent w-[20%]'}`} />
                      </div>

                      <div className="space-y-4 pt-4 border-t border-white/5">
                        <div className="flex items-start space-x-3">
                          <div className="p-1.5 rounded bg-brand-blue/10 text-brand-blue-bright shrink-0 mt-0.5">
                            <Check className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="block text-xs font-semibold text-white uppercase tracking-wider mb-1">Titan Elite Recommendation</span>
                            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                              {bmiResult.advice}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500 text-sm">Please input valid weight and height stats above.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="calorie"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
              >
                {/* Calorie Form Input */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5">
                  <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center space-x-2">
                    <Calculator className="w-4 h-4 text-brand-blue-bright" />
                    <span>Configure Your Bio-Profile</span>
                  </h3>

                  <div className="space-y-4">
                    {/* Weight & Height row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cal-weight-input" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                          Weight (kg)
                        </label>
                        <input
                          id="cal-weight-input"
                          type="number"
                          value={calWeight}
                          onChange={(e) => setCalWeight(e.target.value)}
                          placeholder="75"
                          className="w-full bg-black border border-white/10 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-3.5 py-2.5 text-white text-sm font-sans transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label htmlFor="cal-height-input" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                          Height (cm)
                        </label>
                        <input
                          id="cal-height-input"
                          type="number"
                          value={calHeight}
                          onChange={(e) => setCalHeight(e.target.value)}
                          placeholder="175"
                          className="w-full bg-black border border-white/10 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-3.5 py-2.5 text-white text-sm font-sans transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Age and Gender row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cal-age-input" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                          Age (years)
                        </label>
                        <input
                          id="cal-age-input"
                          type="number"
                          value={calAge}
                          onChange={(e) => setCalAge(e.target.value)}
                          placeholder="28"
                          className="w-full bg-black border border-white/10 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-3.5 py-2.5 text-white text-sm font-sans transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                          Gender
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setCalGender('male')}
                            className={`py-2.5 text-xs font-semibold rounded-lg font-display uppercase tracking-widest cursor-pointer transition-all duration-300 ${
                              calGender === 'male'
                                ? 'bg-brand-blue text-white'
                                : 'bg-black text-gray-400 border border-white/10'
                            }`}
                          >
                            Male
                          </button>
                          <button
                            type="button"
                            onClick={() => setCalGender('female')}
                            className={`py-2.5 text-xs font-semibold rounded-lg font-display uppercase tracking-widest cursor-pointer transition-all duration-300 ${
                              calGender === 'female'
                                ? 'bg-brand-blue text-white'
                                : 'bg-black text-gray-400 border border-white/10'
                            }`}
                          >
                            Female
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Activity Multiplier */}
                    <div>
                      <label htmlFor="cal-activity-select" className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5">
                        Weekly Physical Activity
                      </label>
                      <select
                        id="cal-activity-select"
                        value={calActivity}
                        onChange={(e) => setCalActivity(e.target.value)}
                        className="w-full bg-black border border-white/10 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-3 py-2.5 text-white text-sm font-sans transition-all duration-300"
                      >
                        <option value="1.2">Sedentary (No deliberate workout / Office job)</option>
                        <option value="1.375">Lightly Active (Deliberate walk / lift 1-3 days/wk)</option>
                        <option value="1.55">Moderately Active (Heavy training 4-5 days/wk)</option>
                        <option value="1.725">Very Active (Heavy compound sessions 6-7 days/wk)</option>
                        <option value="1.9">Professional Athlete / Extreme heavy dual training</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Calorie Results */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5">
                  {calorieResult ? (
                    <div className="space-y-5">
                      <span className="block text-xs font-mono uppercase tracking-widest text-gray-400">Calculated Energy Blueprints</span>

                      {/* TDEE */}
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                        <div>
                          <span className="block text-[11px] font-mono text-brand-blue-bright uppercase tracking-wider mb-1">Maintenance Calorie TDEE</span>
                          <span className="text-xs text-gray-400 font-light">To sustain current athletic weight perfectly</span>
                        </div>
                        <span className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                          {calorieResult.tdee} <span className="text-xs font-mono font-medium text-gray-400">kcal</span>
                        </span>
                      </div>

                      {/* Fat Loss */}
                      <div className="p-4 rounded-xl bg-[#1c0d0d] border border-red-950/40 flex items-center justify-between">
                        <div>
                          <span className="block text-[11px] font-mono text-red-400 uppercase tracking-wider mb-1">Target Fat Loss Deficit</span>
                          <span className="text-xs text-gray-400 font-light">Calibrated for healthy recomposition</span>
                        </div>
                        <span className="font-display text-2xl sm:text-3xl font-bold text-red-400 tracking-tight">
                          {calorieResult.fatLoss} <span className="text-xs font-mono font-medium text-gray-400">kcal</span>
                        </span>
                      </div>

                      {/* Muscle Gain */}
                      <div className="p-4 rounded-xl bg-[#091515] border border-brand-blue/30 flex items-center justify-between">
                        <div>
                          <span className="block text-[11px] font-mono text-brand-blue-bright uppercase tracking-wider mb-1">Muscle Building Surplus</span>
                          <span className="text-xs text-gray-400 font-light">To fuels hypertrophic growth synthesis</span>
                        </div>
                        <span className="font-display text-2xl sm:text-3xl font-bold text-brand-blue-bright tracking-tight">
                          {calorieResult.muscleGain} <span className="text-xs font-mono font-medium text-gray-400">kcal</span>
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500 text-sm">Please input valid biological parameters to configure energy.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
