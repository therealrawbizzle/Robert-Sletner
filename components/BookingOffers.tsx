/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Calendar, MapPin, DollarSign, Send, CheckCircle2, FileText, Sparkles, Phone, ShieldCheck, Download, Copy, Check } from 'lucide-react';
import { BookingInquiry } from '../types';
import { ARTIST_BIO } from '../data/albumData';

const BookingOffers: React.FC = () => {
  const [formData, setFormData] = useState<BookingInquiry>({
    name: '',
    organization: '',
    email: '',
    phone: '',
    eventType: 'Festival Headline',
    proposedDate: '',
    location: '',
    offerBudget: '$5,000 - $15,000',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedRider, setCopiedRider] = useState(false);

  const eventTypes: Array<BookingInquiry['eventType']> = [
    'Festival Headline',
    'Club / Venue Tour',
    'Feature / Collaboration',
    'Private Event / Showcase',
    'Sync / Licensing'
  ];

  const budgetTiers = [
    'Under $2,500',
    '$2,500 - $5,000',
    '$5,000 - $15,000',
    '$15,000 - $35,000',
    '$35,000+'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Create mailto fallback link with prefilled booking proposal
    const subject = encodeURIComponent(`[Booking Offer] ${formData.eventType} - ${formData.organization || formData.name}`);
    const body = encodeURIComponent(
      `Hello Raw B Management,\n\nI would like to submit a formal booking offer / inquiry:\n\n` +
      `Contact Name: ${formData.name}\n` +
      `Organization / Venue / Festival: ${formData.organization}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone || 'N/A'}\n` +
      `Engagement Type: ${formData.eventType}\n` +
      `Proposed Date: ${formData.proposedDate || 'Flexible'}\n` +
      `City / Location: ${formData.location || 'N/A'}\n` +
      `Offer / Budget: ${formData.offerBudget}\n\n` +
      `Details & Performance Scope:\n${formData.message}\n\n` +
      `Submitted via Raw B Official Artist Portal.`
    );

    // Provide seamless direct mailto action
    window.location.href = `mailto:${ARTIST_BIO.artistEmail}?subject=${subject}&body=${body}`;
  };

  const copyRiderToClipboard = () => {
    const riderText = `RAW B - OFFICIAL PERFORMANCE RIDER & TECH SPECS\n\nArtist Contact: ${ARTIST_BIO.artistEmail}\n\nTECHNICAL SPECS:\n${ARTIST_BIO.riderHighlights.map(r => `• ${r}`).join('\n')}\n\nBooking inquiries: ${ARTIST_BIO.artistEmail}`;
    navigator.clipboard.writeText(riderText);
    setCopiedRider(true);
    setTimeout(() => setCopiedRider(false), 3000);
  };

  return (
    <section id="booking" className="relative z-10 py-24 md:py-32 px-4 md:px-8 border-t border-white/10 bg-[#0f1026]/90 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-[#a8fbd3]/10 text-[#a8fbd3] border border-[#a8fbd3]/30 tracking-widest uppercase inline-flex items-center gap-2 mb-4">
            <Mail className="w-3.5 h-3.5" />
            Official Bookings & Industry Offers
          </span>
          
          <h2 className="text-4xl md:text-7xl font-heading font-black text-white uppercase tracking-tight leading-none mb-6">
            Secure <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">Raw B</span> Live
          </h2>

          <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed">
            Now accepting offers for festival appearances, headline tours, guest feature collaborations, and sync licensing for the <strong className="text-white font-medium">LUNATIC</strong> album cycle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Booking Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#171836] border border-white/15 rounded-3xl p-6 md:p-10 shadow-2xl backdrop-blur-xl">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#a8fbd3]/20 border border-[#a8fbd3] text-[#a8fbd3] flex items-center justify-center mx-auto shadow-xl shadow-[#a8fbd3]/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                
                <div>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-white uppercase mb-2">
                    Offer In Transit
                  </h3>
                  <p className="text-gray-300 text-sm md:text-base font-light max-w-md mx-auto leading-relaxed">
                    Your inquiry has been formulated for dispatch directly to <span className="text-[#a8fbd3] font-mono">{ARTIST_BIO.artistEmail}</span>. Raw B management reviews all offers within 24-48 hours.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-left max-w-md mx-auto space-y-2 text-xs font-mono text-white/80">
                  <div><strong>Event Type:</strong> {formData.eventType}</div>
                  <div><strong>Proposed Offer:</strong> {formData.offerBudget}</div>
                  <div><strong>Organization:</strong> {formData.organization || formData.name}</div>
                </div>

                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-xl font-mono text-xs uppercase tracking-wider bg-white/10 hover:bg-white hover:text-black text-white transition-all"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Engagement Type Selector */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#a8fbd3] font-bold mb-3">
                    Select Opportunity Type *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {eventTypes.map(type => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setFormData({ ...formData, eventType: type })}
                        className={`p-3 rounded-xl text-xs font-mono text-left transition-all border ${
                          formData.eventType === type
                            ? 'bg-[#a8fbd3] text-black font-bold border-[#a8fbd3] shadow-md shadow-[#a8fbd3]/20'
                            : 'bg-black/40 text-white/80 border-white/10 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Organization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                      Your Name / Representative *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                      Organization / Festival / Venue *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.organization}
                      onChange={e => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Apex Music Group"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                      Direct Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="booking@yourcompany.com"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                    />
                  </div>
                </div>

                {/* Date & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                      Proposed Event / Project Date
                    </label>
                    <input
                      type="text"
                      value={formData.proposedDate}
                      onChange={e => setFormData({ ...formData, proposedDate: e.target.value })}
                      placeholder="e.g. Summer 2026 / Specific Date"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                      City / Location / Venue
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={e => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Los Angeles, CA / Virtual"
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                    />
                  </div>
                </div>

                {/* Offer Budget Range */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#a8fbd3] font-bold mb-2">
                    Proposed Offer / Budget Tier *
                  </label>
                  <select
                    value={formData.offerBudget}
                    onChange={e => setFormData({ ...formData, offerBudget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                  >
                    {budgetTiers.map(tier => (
                      <option key={tier} value={tier} className="bg-[#161732] text-white">
                        {tier}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/70 mb-2">
                    Offer Details & Performance Scope *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details on set duration, stage specs, audience size, co-headliners, or song feature concepts..."
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#a8fbd3] transition-colors"
                  />
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-heading font-black uppercase tracking-wider text-sm bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9] text-black hover:opacity-95 transition-all shadow-xl shadow-[#4fb7b3]/20 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <Send className="w-5 h-5 fill-black" />
                  <span>Transmit Official Booking Offer</span>
                </button>

                <p className="text-center text-xs font-mono text-white/50">
                  Offers dispatch directly to <span className="text-[#a8fbd3] underline">{ARTIST_BIO.artistEmail}</span>
                </p>
              </form>
            )}
          </div>

          {/* Technical Rider & Press Highlights (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact Card */}
            <div className="p-6 md:p-8 rounded-3xl bg-[#171836] border border-white/15 backdrop-blur-xl shadow-xl">
              <div className="flex items-center gap-3 text-[#a8fbd3] mb-3">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-mono text-xs uppercase tracking-widest font-bold">
                  Direct Representation
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-heading font-bold text-white uppercase mb-2">
                Raw B Artist Management
              </h3>
              <p className="text-sm text-gray-300 font-light mb-4 leading-relaxed">
                For expedited consideration of festival contracts, label sync licensing, and high-priority tour bookings:
              </p>
              <a
                href={`mailto:${ARTIST_BIO.artistEmail}`}
                className="inline-flex items-center gap-2 text-sm font-mono text-[#a8fbd3] bg-black/40 px-4 py-2.5 rounded-xl border border-[#a8fbd3]/30 hover:bg-[#a8fbd3] hover:text-black transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>{ARTIST_BIO.artistEmail}</span>
              </a>
            </div>

            {/* Performance Rider Snapshot */}
            <div className="p-6 md:p-8 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-xl space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-white">
                  <FileText className="w-5 h-5 text-[#4fb7b3]" />
                  <h4 className="font-heading font-bold text-base uppercase">
                    Stage Specs & Rider
                  </h4>
                </div>
                <button
                  onClick={copyRiderToClipboard}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/10 hover:bg-white hover:text-black text-white transition-all flex items-center gap-1.5"
                >
                  {copiedRider ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedRider ? 'Copied' : 'Copy Specs'}</span>
                </button>
              </div>

              <ul className="space-y-3 text-xs md:text-sm text-gray-300 font-light">
                {ARTIST_BIO.riderHighlights.map((rider, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a8fbd3] mt-2 shrink-0" />
                    <span>{rider}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Performance Highlights */}
            <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-[#1b1c3d] to-[#12132a] border border-white/10">
              <h4 className="font-heading font-bold text-base text-white uppercase mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#a8fbd3]" />
                Live Performance Guarantee
              </h4>
              <div className="space-y-2.5">
                {ARTIST_BIO.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-[#4fb7b3] shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default BookingOffers;
