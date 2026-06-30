/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Membership from './components/Membership';
import Trainers from './components/Trainers';
import Transformations from './components/Transformations';
import FitnessTools from './components/FitnessTools';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('');

  // Handle smooth scroll navigation
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for sticky header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Pre-fill handlers to increase lead conversion rates
  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    // Reset program so dropdown stays aligned
    setSelectedProgram('');
    handleNavClick('contact');
  };

  const handleRegisterInterest = (programTitle: string) => {
    setSelectedProgram(programTitle);
    // Reset plan so dropdown stays aligned
    setSelectedPlan('');
    handleNavClick('contact');
  };

  const handleBookTrainer = (trainerName: string) => {
    setSelectedProgram('1-on-1 Bespoke Coaching');
    setSelectedPlan('Titan Elite Club');
    handleNavClick('contact');
  };

  // Scroll spy to highlight active menu item
  useEffect(() => {
    const sections = [
      'hero',
      'programs',
      'membership',
      'trainers',
      'transformations',
      'tools',
      'gallery',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030303] text-gray-100 overflow-x-hidden selection:bg-brand-blue selection:text-white">
      {/* Decorative luxury gradient ambient header elements */}
      <div className="absolute top-0 left-0 right-0 h-[450px] bg-gradient-to-b from-brand-blue/10 to-transparent pointer-events-none z-0" />

      {/* Navigation Header */}
      <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

      {/* App Body segments */}
      <main>
        {/* Cinematic Hero */}
        <Hero onCtaClick={handleNavClick} />

        {/* High performance Programs Grid */}
        <Programs onRegisterInterest={handleRegisterInterest} />

        {/* Comparison Tier memberships */}
        <Membership onSelectPlan={handleSelectPlan} />

        {/* Elite Master Trainers */}
        <Trainers onBookTrainer={handleBookTrainer} />

        {/* Swipe comparison Transformations */}
        <Transformations />

        {/* Labs Calculators */}
        <FitnessTools />

        {/* Filterable Media Sanctuary */}
        <Gallery />

        {/* Member reviews */}
        <Testimonials />

        {/* Leads Registration application */}
        <InquiryForm initialPlan={selectedPlan} initialProgram={selectedProgram} />
      </main>

      {/* Structured luxury footer */}
      <Footer onNavClick={handleNavClick} />
    </div>
  );
}

