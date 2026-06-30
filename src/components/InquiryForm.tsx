import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Map } from 'lucide-react';

interface InquiryFormProps {
  initialPlan?: string;
  initialProgram?: string;
}

export default function InquiryForm({ initialPlan = '', initialProgram = '' }: InquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: initialPlan,
    program: initialProgram,
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Synchronize initial selections from parent component triggers
  useEffect(() => {
    if (initialPlan) {
      setFormData((prev) => ({ ...prev, plan: initialPlan }));
    }
  }, [initialPlan]);

  useEffect(() => {
    if (initialProgram) {
      setFormData((prev) => ({ ...prev, program: initialProgram }));
    }
  }, [initialProgram]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate luxury API response dispatch
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#030303] relative overflow-hidden">
      {/* Dynamic light effects */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-brand-blue/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Map & Context Info Area (Left 5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
                Join the Guild
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
                Apply For Club Membership
              </h2>
              <div className="w-16 h-[2px] bg-brand-blue-bright mb-6 shadow-[0_0_8px_#3b82f6]" />
              <p className="text-gray-400 text-sm sm:text-base font-light mb-8 leading-relaxed">
                We extend invitations to individuals seeking serious physical development, bespoke recovery, and private atmosphere. 
                Fill out the application below, and our executive concierge will contact you within 24 hours.
              </p>

              {/* Physical details list */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-brand-blue-bright shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display font-semibold text-sm text-white uppercase tracking-wider mb-1">HQ Location</span>
                    <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                      Titan Chambers, KK Nagar Main Road,<br />
                      Opposite District Court Complex,<br />
                      Madurai - 625020, Tamil Nadu, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-brand-blue-bright shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display font-semibold text-sm text-white uppercase tracking-wider mb-1">Corporate Hotline</span>
                    <p className="text-xs sm:text-sm text-gray-400 font-mono font-light">
                      +91 XXXXX XXXXX (Demo Only)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-brand-blue-bright shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display font-semibold text-sm text-white uppercase tracking-wider mb-1">Private Email</span>
                    <p className="text-xs sm:text-sm text-gray-400 font-light">
                      hello@example.com (Demo Only)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed of Madurai */}
            <div className="mt-12 rounded-2xl overflow-hidden border border-white/10 h-64 bg-black relative shadow-2xl">
              <iframe
                title="Titan Elite Fitness Madurai Location Map"
                src="https://maps.google.com/maps?q=KK%20Nagar%20Madurai,Tamil%20Nadu,India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 grayscale opacity-80 contrast-125 invert-[0.9] hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded font-mono text-[9px] text-brand-blue-bright uppercase tracking-widest flex items-center space-x-1 select-none pointer-events-none">
                <Map className="w-3 h-3" />
                <span>Madurai HQ</span>
              </div>
            </div>
          </div>

          {/* Form container (Right 7 columns) */}
          <div className="lg:col-span-7 flex items-stretch">
            <div className="w-full glass-panel-heavy p-6 sm:p-8 md:p-10 rounded-2xl border border-white/10 relative flex flex-col justify-center">
              {/* Demo Badge */}
              <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-md">
                <ShieldCheck className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                <span className="font-mono text-[9px] text-yellow-500 uppercase tracking-wider font-semibold">Demo Form Only</span>
              </div>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="inquiry-form"
                    id="club-inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="border-b border-white/5 pb-4 mb-2">
                      <h3 className="font-display font-semibold text-lg text-white mb-1">
                        Application Dossier
                      </h3>
                      <p className="text-xs text-gray-500 font-light">
                        Please provide realistic demo information to test the portal submission states.
                      </p>
                    </div>

                    {/* Name */}
                    <div>
                      <label htmlFor="inquiry-name" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Senthil Kumar"
                        className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-4 py-3 text-white text-sm font-sans transition-all duration-300"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inquiry-email" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                          Email Address *
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. senthil@example.com"
                          className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-4 py-3 text-white text-sm font-sans transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label htmlFor="inquiry-phone" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                          Phone Number *
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-4 py-3 text-white text-sm font-sans transition-all duration-300"
                        />
                      </div>
                    </div>

                    {/* Membership and Program dropdowns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inquiry-plan" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                          Desired Membership Level
                        </label>
                        <select
                          id="inquiry-plan"
                          value={formData.plan}
                          onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                          className="w-full bg-black border border-white/10 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-3 py-3 text-white text-sm font-sans transition-all duration-300"
                        >
                          <option value="">-- Choose Access Level --</option>
                          <option value="Titan Starter">Titan Starter (3,500 INR/mo)</option>
                          <option value="Titan Pro">Titan Pro (6,000 INR/mo)</option>
                          <option value="Titan Elite Club">Titan Elite Club (12,500 INR/mo)</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="inquiry-program" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                          Target Physical Program
                        </label>
                        <select
                          id="inquiry-program"
                          value={formData.program}
                          onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                          className="w-full bg-black border border-white/10 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-3 py-3 text-white text-sm font-sans transition-all duration-300"
                        >
                          <option value="">-- Choose Target Program --</option>
                          <option value="Elite Body Recomposition">Elite Body Recomposition</option>
                          <option value="Titan Hypertrophy">Titan Hypertrophy</option>
                          <option value="Championship Powerlifting">Championship Powerlifting</option>
                          <option value="1-on-1 Bespoke Coaching">1-on-1 Bespoke Coaching</option>
                          <option value="Titan Metabolic Nutrition">Titan Metabolic Nutrition</option>
                        </select>
                      </div>
                    </div>

                    {/* Brief notes */}
                    <div>
                      <label htmlFor="inquiry-message" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-2 font-semibold">
                        Brief Athletic Aspirations or Health Remarks
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your fitness background and goals..."
                        className="w-full bg-black border border-white/10 hover:border-white/20 focus:border-brand-blue-bright/60 focus:outline-none rounded-lg px-4 py-3 text-white text-sm font-sans transition-all duration-300 resize-none"
                      />
                    </div>

                    {/* Action button */}
                    <button
                      id="inquiry-submit-btn"
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 bg-brand-blue hover:bg-brand-blue-bright disabled:bg-brand-blue/60 text-white font-display uppercase tracking-widest text-xs font-bold rounded-xl shadow-[0_4px_25px_rgba(0,82,255,0.35)] hover:shadow-[0_4px_35px_rgba(0,82,255,0.5)] cursor-pointer transition-all duration-300 flex items-center justify-center space-x-2.5"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing Application...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4.5 h-4.5 text-white" />
                          <span>Submit VIP Application</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    id="form-success-alert"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="w-16 h-16 bg-brand-blue/10 border border-brand-blue-bright/30 rounded-full flex items-center justify-center mx-auto text-brand-blue-bright shadow-[0_0_20px_rgba(0,82,255,0.15)]">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                        Application Received
                      </h3>
                      <p className="text-gray-300 text-sm font-light max-w-md mx-auto leading-relaxed">
                        Thank you, <span className="text-white font-medium">{formData.name}</span>. Your dossier has been logged. 
                        An elite performance architect will review your stats and reach out via phone (<span className="text-white font-mono">{formData.phone}</span>) within 24 business hours.
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/5 max-w-sm mx-auto">
                      <button
                        id="btn-back-to-form"
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            phone: '',
                            plan: '',
                            program: '',
                            message: '',
                          });
                        }}
                        className="text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-brand-blue-bright transition-colors cursor-pointer"
                      >
                        ← Submit Another Demonstration Dossier
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
