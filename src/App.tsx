/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X, Facebook, Instagram, Phone, Mail, MapPin, AlertTriangle, ArrowUp, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { gymInfo } from './data';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Timetable from './components/Timetable';
import BMICalculator from './components/BMICalculator';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import ContactBooking from './components/ContactBooking';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Interaction synchronization state
  const [prefilledInquiry, setPrefilledInquiry] = useState('');
  const [selectedProgramCategory, setSelectedProgramCategory] = useState('all');

  // Track scroll position to style navbar and toggle back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Programs', href: '#programs' },
    { label: 'Timetable', href: '#timetable' },
    { label: 'BMI Calc', href: '#bmi-calculator' },
    { label: 'Coaches', href: '#trainers' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Book Now', href: '#contact', primary: true }
  ];

  // Booking interactions
  const handleJoinNow = () => {
    setPrefilledInquiry('General Facility Inquiry');
    scrollToSection('pricing');
  };

  const handleBookFreeTrial = () => {
    setPrefilledInquiry('Free Trial Day Pass');
    scrollToSection('contact');
  };

  const handleBookClass = (className: string) => {
    setPrefilledInquiry(`Restorative Stretching Class: ${className}`);
    scrollToSection('contact');
  };

  const handleBookTrainer = (trainerName: string) => {
    setPrefilledInquiry(`Private Session with ${trainerName}`);
    scrollToSection('contact');
  };

  const handlePlanSelect = (planName: string) => {
    setPrefilledInquiry(`Membership Inquiry: ${planName}`);
    scrollToSection('contact');
  };

  const handleSelectProgramCategory = (category: string) => {
    setSelectedProgramCategory(category);
    scrollToSection('timetable');
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-lime-400 selection:text-zinc-950 relative">
      
      {/* 🇺🇸 Independence Day Hours Alert Banner */}
      <div className="bg-gradient-to-r from-red-600 via-zinc-900 to-blue-600 text-zinc-100 px-4 py-2.5 text-center text-xs font-mono flex items-center justify-center gap-2 relative z-50 border-b border-white/10 shadow-[0_4px_15px_rgba(239,68,68,0.2)]">
        <span className="animate-pulse">🇺🇸</span>
        <span>
          <strong>Independence Day Hours Alert:</strong> Holiday hours might affect staffed reception desk today (July 4th). Members enjoy continuous <strong>24/7 keycard entry</strong> as usual!
        </span>
      </div>

      {/* Navigation Header */}
      <nav className={`fixed top-10 left-0 right-0 z-40 transition-all duration-300 mx-auto px-4 sm:px-6 max-w-7xl ${
        scrolled ? 'top-2' : ''
      }`}>
        <div className={`mx-auto rounded-3xl border transition-all duration-300 flex items-center justify-between px-5 py-4 ${
          scrolled 
            ? 'bg-zinc-950/90 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.9)] backdrop-blur-md' 
            : 'bg-[#050505]/60 border-white/5 backdrop-blur-sm'
        }`}>
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-lime-400 rounded-full flex items-center justify-center text-black font-black italic tracking-tighter group-hover:scale-105 transition-transform text-base select-none">D1</div>
            <div className="leading-none">
              <span className="font-display font-black text-sm tracking-tighter text-zinc-50 block uppercase leading-none">
                DAY ONE <span className="text-lime-400">FAMILY FITNESS</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-zinc-500 block uppercase mt-1">
                Lampasas, Texas • Est. 2023
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href.replace('#', ''));
                }}
                className={`text-xs font-mono tracking-widest uppercase transition-all ${
                  link.primary
                    ? 'px-6 py-2 border-2 border-lime-400 text-lime-400 rounded-full hover:bg-lime-400 hover:text-black font-black transition-colors duration-300'
                    : 'text-zinc-400 hover:text-white font-bold'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-zinc-100 rounded-lg bg-zinc-900 border border-zinc-800 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[110px] bg-zinc-950/98 z-30 lg:hidden px-6 py-8 border-t border-zinc-900 flex flex-col justify-between"
          >
            <div className="space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href.replace('#', ''));
                  }}
                  className={`block text-center py-3.5 font-display text-lg font-bold uppercase tracking-wider rounded-xl transition-all ${
                    link.primary
                      ? 'bg-lime-400 text-zinc-950 shadow-md'
                      : 'bg-zinc-900 text-zinc-300 border border-zinc-850 hover:bg-zinc-850'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Quick social & phone triggers inside drawer */}
            <div className="border-t border-zinc-900 pt-6 text-center space-y-4">
              <a
                href={`tel:${gymInfo.phone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-2 text-lime-400 font-mono text-sm font-bold"
              >
                <Phone className="w-4 h-4" /> {gymInfo.phone}
              </a>
              <div className="flex justify-center gap-4 text-zinc-400">
                <a href={gymInfo.facebookUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-full hover:text-lime-400">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href={gymInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-full hover:text-lime-400">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Core Website Layout Sections */}
      <main>
        
        {/* 1. Hero Section */}
        <Hero 
          onJoinNowClick={handleJoinNow} 
          onBookFreeTrialClick={handleBookFreeTrial} 
        />

        {/* 2. Class and Training Programs */}
        <Programs 
          onSelectCategory={handleSelectProgramCategory} 
          onBookClassClick={handleBookClass} 
        />

        {/* 3. Timetable / Scheduler */}
        <Timetable 
          selectedCategoryFromProps={selectedProgramCategory} 
          onBookClassClick={handleBookClass} 
        />

        {/* 4. Interactive BMI & Calorie Target Calculator */}
        <BMICalculator />

        {/* 5. Trainer Profiles */}
        <Trainers 
          onBookTrainerClick={handleBookTrainer} 
        />

        {/* 6. Simple & Custom Pricing */}
        <Pricing 
          onPlanSelect={handlePlanSelect} 
        />

        {/* 7. Gallery with Image Lightbox */}
        <Gallery />

        {/* 8. Testimonials Section */}
        <Testimonials />

        {/* 9. Contact, Maps, and Interactive Booking */}
        <ContactBooking 
          prefilledInquiry={prefilledInquiry} 
        />

      </main>

      {/* Footer Section */}
      <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8 text-zinc-400 text-sm font-sans relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
            
            {/* Logo and Slogan */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2.5 bg-lime-400 text-zinc-950 rounded-xl">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-display font-black text-zinc-100 block tracking-widest text-sm uppercase">
                    DAY ONE FAMILY FITNESS
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-lime-400 block uppercase">
                    Lampasas, Texas
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans mt-3">
                &ldquo;{gymInfo.tagline}&rdquo; <br />
                Whether you are seeking extreme powerlifting, tactical bodybuilding, or gentle restorative stretching to decompress, we are your neighborhood home.
              </p>
              
              {/* Social Channels */}
              <div className="flex gap-2 pt-2">
                <a
                  href={gymInfo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-lime-400 hover:border-lime-500/20 transition-all cursor-pointer"
                  title="Facebook Community"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={gymInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-lime-400 hover:border-lime-500/20 transition-all cursor-pointer"
                  title="Instagram Page"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links Map */}
            <div className="md:col-span-2.5">
              <h4 className="text-zinc-200 font-mono text-[11px] uppercase tracking-wider mb-4 font-bold">Training Deck</h4>
              <ul className="space-y-2.5 text-xs font-sans">
                <li><a href="#programs" onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }} className="hover:text-lime-400 transition-colors">Class Programs</a></li>
                <li><a href="#timetable" onClick={(e) => { e.preventDefault(); scrollToSection('timetable'); }} className="hover:text-lime-400 transition-colors">Interactive Schedule</a></li>
                <li><a href="#bmi-calculator" onClick={(e) => { e.preventDefault(); scrollToSection('bmi-calculator'); }} className="hover:text-lime-400 transition-colors">BMI Calorie Calculator</a></li>
                <li><a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }} className="hover:text-lime-400 transition-colors">Facility Tour</a></li>
              </ul>
            </div>

            {/* Members Hub */}
            <div className="md:col-span-2.5">
              <h4 className="text-zinc-200 font-mono text-[11px] uppercase tracking-wider mb-4 font-bold">Rates & Crew</h4>
              <ul className="space-y-2.5 text-xs font-sans">
                <li><a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }} className="hover:text-lime-400 transition-colors">Membership Options</a></li>
                <li><a href="#trainers" onClick={(e) => { e.preventDefault(); scrollToSection('trainers'); }} className="hover:text-lime-400 transition-colors">Day One Coaches</a></li>
                <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }} className="hover:text-lime-400 transition-colors font-sans">Google Testimonials</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="hover:text-lime-400 transition-colors">Contact Support</a></li>
              </ul>
            </div>

            {/* Contact quick address panel */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-zinc-200 font-mono text-[11px] uppercase tracking-wider font-bold">Hometown Headquarters</h4>
              
              <div className="space-y-3.5 text-xs">
                <div className="flex items-start gap-2 text-zinc-500">
                  <MapPin className="w-4 h-4 shrink-0 text-lime-400" />
                  <span className="text-zinc-400 font-sans leading-relaxed">
                    {gymInfo.address}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-zinc-500">
                  <Phone className="w-4 h-4 shrink-0 text-lime-400" />
                  <a href={`tel:${gymInfo.phone}`} className="text-zinc-300 font-sans hover:text-lime-400 font-bold">
                    {gymInfo.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2 text-zinc-500">
                  <Mail className="w-4 h-4 shrink-0 text-lime-400" />
                  <a href={`mailto:${gymInfo.email}`} className="text-zinc-400 font-sans hover:text-lime-400">
                    {gymInfo.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

          <hr className="border-zinc-900 my-8" />

          {/* Copyright bottom */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-mono">
            <span>&copy; {new Date().getFullYear()} {gymInfo.name}. All Rights Reserved.</span>
            <div className="flex gap-4">
              <span>Hometown Gym &bull; Lampasas TX</span>
              <span>Psalm 127:1</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Back to top button floating */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 p-3 bg-lime-400 hover:bg-lime-300 text-zinc-950 rounded-xl z-40 cursor-pointer shadow-lg active:scale-95 transition-all"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
