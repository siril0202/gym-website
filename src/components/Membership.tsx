import { useState } from 'react';
import { motion } from 'motion/react';
import { MEMBERSHIP_PLANS } from '../data';
import { Check, ShieldCheck, Sparkles, Zap } from 'lucide-react';

interface MembershipProps {
  onSelectPlan: (planName: string) => void;
}

export default function Membership({ onSelectPlan }: MembershipProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section id="membership" className="py-24 bg-[#030303] relative overflow-hidden">
      {/* Dynamic background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/3 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
            Elite Access
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
            Select Your Membership Level
          </h2>
          <div className="w-16 h-[2px] bg-brand-blue-bright mx-auto mb-6 shadow-[0_0_8px_#3b82f6]" />
          <p className="text-gray-400 text-sm sm:text-base font-light">
            We operate with strictly capped capacities to maintain privacy and unmatched machine availability. 
            Select your access level and claim your slot.
          </p>

          {/* Billing Toggle */}
          <div className="mt-10 inline-flex items-center p-1 rounded-lg bg-white/5 border border-white/10">
            <button
              id="billing-monthly-btn"
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-md font-display uppercase tracking-widest text-xs font-semibold cursor-pointer transition-all duration-300 ${
                billingCycle === 'monthly'
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/30'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly Blueprint
            </button>
            <button
              id="billing-annual-btn"
              onClick={() => setBillingCycle('annual')}
              className={`relative px-5 py-2 rounded-md font-display uppercase tracking-widest text-xs font-semibold cursor-pointer transition-all duration-300 ${
                billingCycle === 'annual'
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/30'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>Annual Guild</span>
              <span className="absolute -top-3 -right-2 bg-brand-blue-bright text-black font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-normal">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, index) => {
            const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnual;
            const periodLabel = billingCycle === 'monthly' ? '/ month' : '/ year';
            const savings = plan.priceMonthly * 12 - plan.priceAnnual;

            return (
              <motion.div
                key={plan.id}
                id={`membership-card-${plan.id}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative rounded-2xl flex flex-col justify-between p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#0e1628] to-[#050505] border-2 border-brand-blue-bright shadow-[0_0_35px_rgba(0,82,255,0.15)] scale-102 lg:scale-105 z-10'
                    : 'glass-panel border border-white/5 hover:border-white/20 transition-all duration-300'
                }`}
              >
                {/* Popular or Special Badge */}
                {plan.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-blue-bright text-black font-display text-[10px] uppercase font-extrabold tracking-widest px-4 py-1 rounded-full shadow-lg flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 fill-black" />
                    <span>{plan.badge}</span>
                  </span>
                )}

                {/* Plan Header */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                      {plan.name}
                    </h3>
                    {plan.popular && <Zap className="w-5 h-5 text-brand-blue-bright fill-brand-blue-bright" />}
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm font-light mb-6">
                    {plan.description}
                  </p>

                  {/* Pricing Display */}
                  <div className="mb-6">
                    <span className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                      {formatPrice(price)}
                    </span>
                    <span className="font-mono text-xs text-gray-400 ml-1">
                      {periodLabel}
                    </span>
                    {billingCycle === 'annual' && savings > 0 && (
                      <span className="block text-[11px] font-mono text-brand-blue-bright mt-2">
                        Save {formatPrice(savings)} annually
                      </span>
                    )}
                  </div>

                  <hr className="border-white/5 mb-6" />

                  {/* Features List */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-3">
                        <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${plan.popular ? 'bg-brand-blue-bright/20 text-brand-blue-bright' : 'bg-white/5 text-gray-400'}`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA Button */}
                <button
                  id={`membership-cta-${plan.id}`}
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-4 rounded-xl font-display uppercase tracking-widest text-xs font-bold transition-all duration-300 cursor-pointer ${
                    plan.popular
                      ? 'bg-brand-blue text-white shadow-[0_4px_25px_rgba(0,82,255,0.4)] hover:bg-brand-blue-bright hover:shadow-[0_4px_35px_rgba(0,82,255,0.6)] hover:scale-[1.02]'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20'
                  }`}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{plan.ctaText}</span>
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
