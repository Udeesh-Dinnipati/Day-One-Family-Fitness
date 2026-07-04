import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Calendar, Clock, CheckCircle2, ChevronRight, Compass, MessageSquare, AlertCircle, Share2, Printer, ExternalLink } from 'lucide-react';
import { gymInfo } from '../data';

interface ContactBookingProps {
  prefilledInquiry: string;
}

export default function ContactBooking({ prefilledInquiry }: ContactBookingProps) {
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Free Trial Day Pass');
  const [prefDate, setPrefDate] = useState('');
  const [prefTime, setPrefTime] = useState('08:00 AM');
  const [message, setMessage] = useState('');

  // UI States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [generatedPassId, setGeneratedPassId] = useState('');

  // Handle Prefill triggers
  useEffect(() => {
    if (prefilledInquiry) {
      setInquiryType(prefilledInquiry);
      // Smooth scroll to contact section
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [prefilledInquiry]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);

    // Simulate server side registering database entry
    setTimeout(() => {
      setIsSubmitting(false);
      // Generate a realistic ticket/pass ID e.g. D1-76550-9823
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      setGeneratedPassId(`D1-TX-${randomSuffix}`);
      setShowSuccessModal(true);
    }, 1500);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setShowSuccessModal(false);
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-zinc-950 z-0"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Get Started
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Claim Your <span className="text-lime-400">Day One Access</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm sm:text-base">
            Have questions or ready to book? Complete the form below to register your trial pass or custom family rate. We will get your pass generated instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Booking Form Card */}
          <div className="lg:col-span-7 bg-zinc-900 border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-lime-400/10 text-lime-400 rounded-2xl border border-lime-400/10">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-black italic text-zinc-100 uppercase tracking-tight">
                    Trial & Membership Portal
                  </h3>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block mt-0.5">Real-time instant ticket registration</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3.5 text-zinc-100 text-sm outline-none transition-all placeholder-zinc-600"
                  />
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3.5 text-zinc-100 text-sm outline-none transition-all placeholder-zinc-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(512) 564-1744"
                      className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3.5 text-zinc-100 text-sm outline-none transition-all placeholder-zinc-600"
                    />
                  </div>
                </div>

                {/* Type of Inquiry Select */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">What are you booking?</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-3 px-3.5 text-zinc-100 text-sm outline-none transition-all"
                  >
                    <option value="Free Trial Day Pass">Free Trial Day Pass (0$ Cost)</option>
                    <option value="Hometown Single Membership">Hometown Single ($39/mo)</option>
                    <option value="Family Combo Membership">Family Combo ($69/mo)</option>
                    <option value="Restorative Stretching Class">Restorative Stretching Class Spot</option>
                    <option value="General Facility Inquiry">General Questions / Come Visit</option>
                  </select>
                </div>

                {/* Date & Time Pref */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Preferred Visit Date</label>
                    <input
                      type="date"
                      required
                      value={prefDate}
                      onChange={(e) => setPrefDate(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3.5 text-zinc-100 text-sm outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Approximate Arrival Time</label>
                    <select
                      value={prefTime}
                      onChange={(e) => setPrefTime(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3.5 text-zinc-100 text-sm outline-none transition-all"
                    >
                      <option value="06:00 AM">Morning (06:00 AM - 09:00 AM)</option>
                      <option value="10:00 AM">Late Morning (10:00 AM - 12:00 PM)</option>
                      <option value="02:00 PM">Afternoon (02:00 PM - 05:00 PM)</option>
                      <option value="06:00 PM">Evening (06:00 PM - 08:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Custom Note */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Optional Notes / Injuries / Goals</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your fitness background or any questions..."
                    className="w-full bg-zinc-950 border border-white/5 focus:border-lime-400 focus:ring-1 focus:ring-lime-400 rounded-xl py-2.5 px-3.5 text-zinc-100 text-sm outline-none transition-all placeholder-zinc-600 resize-none"
                  ></textarea>
                </div>
              </form>
            </div>

            {/* Submit Actions */}
            <div className="mt-8 pt-4 border-t border-white/5">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting || !name || !email || !phone}
                className={`w-full py-4 text-zinc-950 font-display font-black rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  isSubmitting || !name || !email || !phone
                    ? 'bg-zinc-800 text-zinc-500 border border-white/5 cursor-not-allowed'
                    : 'bg-lime-400 hover:bg-lime-300 shadow-[0_4px_20px_rgba(204,255,0,0.2)] active:scale-[0.98]'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-zinc-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Registering Access Ticket...
                  </>
                ) : (
                  <>
                    Get Instant Pass <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
              
              <div className="flex justify-center items-center gap-1.5 text-[10px] text-zinc-500 font-mono mt-3">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-lime-400" />
                <span>No payment required. High-speed pass registration secured.</span>
              </div>
            </div>

          </div>

          {/* Business Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Contact Details Card */}
            <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
              <h3 className="text-lg font-display font-black italic text-zinc-50 uppercase tracking-tight mb-5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-lime-400"></span>
                Gym Location & Contact
              </h3>
              
              <div className="space-y-4.5">
                {/* Address */}
                <div className="flex gap-3.5 items-start">
                  <div className="p-2.5 bg-zinc-950 text-lime-400 border border-white/5 rounded-xl shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">Street Address</span>
                    <p className="text-zinc-200 text-sm mt-0.5 leading-relaxed font-sans font-medium">
                      {gymInfo.address}
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gymInfo.name + ' ' + gymInfo.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-lime-400 font-mono uppercase mt-2 hover:underline tracking-wider font-bold"
                    >
                      Get Driving Directions <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-3.5 items-start">
                  <div className="p-2.5 bg-zinc-950 text-lime-400 border border-white/5 rounded-xl shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">Direct Phone Line</span>
                    <a
                      href={`tel:${gymInfo.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-zinc-200 text-sm font-sans font-bold hover:text-lime-400 block mt-0.5"
                    >
                      {gymInfo.phone}
                    </a>
                    <span className="text-[10px] text-zinc-500 block font-mono">Friendly staff answers 8am-8pm</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3.5 items-start">
                  <div className="p-2.5 bg-zinc-950 text-lime-400 border border-white/5 rounded-xl shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">Email Support</span>
                    <a
                      href={`mailto:${gymInfo.email}`}
                      className="text-zinc-200 text-sm font-sans hover:text-lime-400 block mt-0.5 font-bold"
                    >
                      {gymInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours & Popular Times Card */}
            <div id="hours" className="bg-zinc-900 border border-white/5 rounded-3xl p-6 relative overflow-hidden flex-1 flex flex-col justify-between shadow-2xl">
              <div>
                <h3 className="text-lg font-display font-black italic text-zinc-50 uppercase tracking-tight mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-lime-400" />
                  Staffed Hours
                </h3>
                
                <div className="space-y-2.5">
                  {gymInfo.hours.map((h, i) => (
                    <div key={i} className="flex justify-between items-center text-xs border-b border-white/5 pb-2 last:border-0">
                      <span className="font-mono text-zinc-400 uppercase tracking-wider">{h.days}</span>
                      <span className="font-sans text-zinc-100 font-bold">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Times Note */}
              <div className="mt-6 p-3.5 bg-zinc-950 border border-white/5 rounded-2xl">
                <div className="flex gap-2 items-center text-xs font-mono text-lime-400">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span className="font-bold">Popular Peak Times</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-sans mt-1.5 leading-relaxed">
                  People typically spend <strong>1 - 1.5 hours</strong> here. 10 AM is generally peaceful and not too busy, while stretching class runs Monday, Tuesday, Thursday from 6:00 PM to 7:00 PM.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Mock Map / Directions Graphic Widget */}
        <div className="max-w-6xl mx-auto mt-8 bg-zinc-900 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row gap-6 items-center shadow-2xl">
          
          {/* Styled Graphic Representation of a Map */}
          <div className="w-full md:w-2/5 aspect-[16/9] bg-zinc-950 border border-white/5 rounded-2xl relative overflow-hidden flex items-center justify-center">
            {/* Abstract highway lines styling */}
            <div className="absolute top-1/4 bottom-1/4 left-0 right-0 border-y border-dashed border-white/5 pointer-events-none"></div>
            <div className="absolute left-1/2 right-1/2 top-0 bottom-0 border-x border-dashed border-white/5 pointer-events-none"></div>
            <div className="absolute w-24 h-24 border border-white/5 rounded-full rotate-45 border-dashed pointer-events-none"></div>

            {/* Highway Accent */}
            <div className="absolute h-4 bg-zinc-900 w-full rotate-12 flex items-center justify-center border-y border-white/5">
              <span className="text-[8px] font-mono text-zinc-500 tracking-widest uppercase">S Highway 281 (US-281)</span>
            </div>

            {/* Marker */}
            <div className="absolute z-10 flex flex-col items-center">
              <div className="w-4 h-4 bg-lime-400 rounded-full flex items-center justify-center animate-ping absolute"></div>
              <div className="w-4 h-4 bg-lime-400 rounded-full border-2 border-zinc-950 relative z-20 flex items-center justify-center shadow-lg">
                <div className="w-1.5 h-1.5 bg-zinc-950 rounded-full"></div>
              </div>
              <span className="mt-1 bg-zinc-900 border border-white/5 text-[9px] font-mono font-bold text-lime-400 px-1.5 py-0.5 rounded shadow-lg whitespace-nowrap">
                Day One Gym
              </span>
            </div>
          </div>

          <div className="flex-1">
            <h4 className="text-base font-display font-black italic text-zinc-100 uppercase tracking-tight">Hometown landmark reference</h4>
            <p className="text-xs text-zinc-400 font-sans mt-1.5 leading-relaxed">
              We are located at <strong>2208 US-281, Lampasas, TX 76550</strong>. Right alongside Highway 281 with spacious designated parking, including easy access to our outdoor turf carry and tire-flip yard. Stop by during staff hours for a direct guided walk-through.
            </p>
          </div>
        </div>

      </div>

      {/* Trial Ticket Confirmation Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 bg-zinc-950/90 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border border-white/5 p-6 md:p-8 rounded-3xl max-w-lg w-full text-center relative shadow-2xl overflow-hidden"
            >
              {/* Confetti element */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-400"></div>

              <div className="flex justify-center mb-4">
                <div className="p-3 bg-lime-500/10 text-lime-400 rounded-full">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
              </div>

              <h3 className="text-2xl font-display font-black italic text-zinc-50 uppercase tracking-tight">
                Pass Generated Successfully!
              </h3>
              <p className="text-xs text-zinc-400 mt-2 font-sans">
                Hey <strong className="text-zinc-200">{name}</strong>, your access confirmation is registered. We sent a backup copy to your email (<span className="italic">{email}</span>).
              </p>

              {/* Graphical pass ticker layout */}
              <div className="bg-zinc-950 border border-white/5 rounded-2xl p-5 my-6 text-left relative overflow-hidden font-mono shadow-inner">
                {/* Perforation line */}
                <div className="absolute left-0 right-0 bottom-12 border-t border-dashed border-white/10"></div>
                <div className="absolute -left-3 bottom-10.5 w-6 h-6 bg-zinc-900 border border-white/5 rounded-full"></div>
                <div className="absolute -right-3 bottom-10.5 w-6 h-6 bg-zinc-900 border border-white/5 rounded-full"></div>

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Access Pass</span>
                    <span className="text-sm font-display font-black text-zinc-100 uppercase tracking-tight italic mt-1 block">Day One Family Fitness</span>
                  </div>
                  <span className="text-[10px] text-lime-400 bg-lime-400/10 border border-lime-400/20 px-2 py-0.5 rounded font-bold uppercase tracking-wide">
                    ACTIVE
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8 text-[11px]">
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider font-bold">REGISTRATION ID</span>
                    <span className="text-zinc-200 font-bold block mt-0.5 text-xs">{generatedPassId}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider font-bold">HOLDER</span>
                    <span className="text-zinc-200 font-bold block mt-0.5 truncate">{name}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider font-bold">PROGRAM TYPE</span>
                    <span className="text-zinc-200 font-bold block mt-0.5 text-xs">{inquiryType}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block uppercase tracking-wider font-bold">VISIT TIME</span>
                    <span className="text-zinc-200 font-bold block mt-0.5">{prefDate || 'Selected Date'} @ {prefTime}</span>
                  </div>
                </div>

                {/* Stub bottom */}
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">SHOW AT RECEPTION</span>
                  <div className="flex gap-0.5">
                    {/* Abstract barcodes */}
                    <span className="w-1 bg-zinc-500 h-6"></span>
                    <span className="w-2 bg-zinc-500 h-6"></span>
                    <span className="w-0.5 bg-zinc-500 h-6"></span>
                    <span className="w-1.5 bg-zinc-500 h-6"></span>
                    <span className="w-0.5 bg-zinc-500 h-6"></span>
                    <span className="w-2 bg-zinc-500 h-6"></span>
                    <span className="w-1 bg-zinc-500 h-6"></span>
                  </div>
                </div>
              </div>

              {/* Options */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-mono text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Print Pass
                </button>
                <button
                  onClick={resetForm}
                  className="flex-1 py-2.5 bg-lime-400 hover:bg-lime-300 text-zinc-950 font-display font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                  Done, Thank You!
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
