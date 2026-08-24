/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Play, Disc3, Mail, Sparkles, Menu, X, ArrowDown, ChevronRight, Music, Palette, User, Send, Radio } from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import StreamingProfiles from './components/StreamingProfiles';
import OfficialLinks from './components/OfficialLinks';
import ArtGallery from './components/ArtGallery';
import AboutArtist from './components/AboutArtist';
import BookingOffers from './components/BookingOffers';
import AIChat from './components/AIChat';
import { ARTIST_BIO } from './data/albumData';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen text-white selection:bg-[#4fb7b3] selection:text-black cursor-auto md:cursor-none overflow-x-hidden pb-20">
      <CustomCursor />
      <FluidBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 py-5 bg-[#12132a]/80 backdrop-blur-xl border-b border-white/10">
        
        {/* Brand */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 cursor-pointer z-50 group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#31326f] via-[#4fb7b3] to-[#a8fbd3] flex items-center justify-center text-black font-black font-heading text-sm shadow-md shadow-[#4fb7b3]/20">
            R
          </div>
          <div>
            <span className="font-heading text-lg md:text-xl font-bold tracking-tighter text-white block leading-none">
              RAW B
            </span>
            <span className="text-[10px] font-mono text-[#a8fbd3] tracking-widest uppercase block mt-0.5">
              LUNATIC
            </span>
          </div>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-7 text-xs font-mono font-bold tracking-widest uppercase">
          {[
            { name: 'Spotify & Music', id: 'music' },
            { name: 'Official Links', id: 'links' },
            { name: 'Art & Merch', id: 'art' },
            { name: 'About Raw B', id: 'about' },
            { name: 'Bookings & Offers', id: 'booking' },
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => scrollToSection(item.id)}
              className="text-white/80 hover:text-[#a8fbd3] transition-colors cursor-pointer bg-transparent border-none py-1"
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => scrollToSection('booking')}
            className="border border-[#a8fbd3] bg-[#a8fbd3]/10 hover:bg-[#a8fbd3] hover:text-black text-[#a8fbd3] px-6 py-2.5 rounded-xl text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 shadow-md shadow-[#a8fbd3]/10"
          >
            Submit Offer
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50 relative w-10 h-10 flex items-center justify-center p-2 rounded-xl bg-white/10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#161732]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden px-6 text-center"
          >
            {[
              { name: 'Spotify & Music', id: 'music' },
              { name: 'Official Links', id: 'links' },
              { name: 'Art Showcase & Merch', id: 'art' },
              { name: 'About Raw B', id: 'about' },
              { name: 'Bookings & Offers', id: 'booking' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-2xl font-heading font-bold text-white hover:text-[#a8fbd3] transition-colors uppercase bg-transparent border-none"
              >
                {item.name}
              </button>
            ))}
            
            <button 
              onClick={() => scrollToSection('booking')}
              className="mt-6 border border-[#a8fbd3] px-8 py-3.5 rounded-xl text-xs font-mono font-bold tracking-widest uppercase bg-[#a8fbd3] text-black shadow-xl shadow-[#a8fbd3]/30"
            >
              Submit Booking Offer
            </button>
            
            <div className="absolute bottom-10 text-xs font-mono text-white/50">
              Direct Contact: <span className="text-[#a8fbd3]">{ARTIST_BIO.artistEmail}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden px-4 pt-20">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center w-full max-w-5xl"
        >
          {/* Tag / Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#a8fbd3] animate-ping" />
            <span className="text-xs md:text-sm font-mono tracking-widest uppercase text-[#a8fbd3] font-bold">
              Official Artist Showcase & Booking Portal
            </span>
          </motion.div>

          {/* Main Title: LUNATIC */}
          <div className="relative w-full flex justify-center items-center my-2">
            <GradientText 
              text="LUNATIC" 
              as="h1" 
              className="text-[17vw] md:text-[14vw] lg:text-[12vw] leading-[0.88] font-black tracking-tighter text-center" 
            />
            {/* Ambient Backlight Orb */}
            <motion.div 
              className="absolute -z-20 w-[55vw] h-[55vw] bg-[#4fb7b3]/15 blur-[60px] rounded-full pointer-events-none"
              animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.25, 0.5, 0.25] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
          </div>
          
          {/* Subtitle - Exact Requested Copy */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-lg md:text-2xl font-light text-white/90 tracking-wide max-w-2xl mx-auto mt-4 mb-8 px-4 leading-relaxed font-sans"
          >
            the long awaited new album from <span className="font-semibold text-[#a8fbd3]">Raw B</span> available soon.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center px-4"
          >
            <button
              onClick={() => scrollToSection('music')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#1DB954] via-[#a8fbd3] to-[#4fb7b3] text-black font-heading font-black text-xs md:text-sm uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#1DB954]/30 flex items-center justify-center gap-3 cursor-pointer"
            >
              <Radio className="w-4 h-4 stroke-black" />
              <span>Stream Raw B Discography</span>
            </button>

            <button
              onClick={() => scrollToSection('booking')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white hover:text-black text-white border border-white/20 font-heading font-bold text-xs md:text-sm uppercase tracking-wider transition-all backdrop-blur-md flex items-center justify-center gap-3 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Book Raw B / Submit Offer</span>
            </button>
          </motion.div>

          {/* Key metrics ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-3 gap-6 md:gap-12 mt-14 pt-8 border-t border-white/10 text-center w-full max-w-xl"
          >
            <div>
              <span className="text-xl md:text-3xl font-heading font-bold text-[#a8fbd3] block">
                {ARTIST_BIO.stats.releasedAlbums}
              </span>
              <span className="text-[10px] md:text-xs font-mono text-gray-400 uppercase tracking-widest">Released Albums</span>
            </div>
            <div>
              <span className="text-xl md:text-3xl font-heading font-bold text-white block">
                {ARTIST_BIO.stats.vaultTracks}
              </span>
              <span className="text-[10px] md:text-xs font-mono text-gray-400 uppercase tracking-widest">Vault Tracks</span>
            </div>
            <div>
              <span className="text-xl md:text-3xl font-heading font-bold text-[#4fb7b3] block">OPEN</span>
              <span className="text-[10px] md:text-xs font-mono text-gray-400 uppercase tracking-widest">Booking Offers</span>
            </div>
          </motion.div>

        </motion.div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('music')}
          className="mt-12 text-white/40 hover:text-white transition-colors animate-bounce p-2"
          aria-label="Scroll down to music"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </header>

      {/* MARQUEE */}
      <div className="relative py-4 md:py-5 bg-white text-black z-20 overflow-hidden border-y-2 border-black shadow-[0_0_40px_rgba(255,255,255,0.3)]">
        <motion.div 
          className="flex w-fit will-change-transform"
          animate={{ x: "-50%" }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {[0, 1].map((key) => (
            <div key={key} className="flex whitespace-nowrap shrink-0">
              {[...Array(4)].map((_, i) => (
                <span key={i} className="text-xl md:text-4xl font-heading font-black px-8 flex items-center gap-4 tracking-tight">
                  RAW B <span className="text-black text-lg md:text-2xl">●</span> 
                  LUNATIC <span className="text-black text-lg md:text-2xl">●</span> 
                  NEW ALBUM AVAILABLE SOON <span className="text-black text-lg md:text-2xl">●</span> 
                  OFFICIAL BOOKING PORTAL <span className="text-black text-lg md:text-2xl">●</span> 
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* 1. OFFICIAL STREAMING PLATFORMS & SPOTIFY WIDGETS (RAW B & MR SLETNER) */}
      <StreamingProfiles />

      {/* 1.5. OFFICIAL LINKS & SOCIAL ECOSYSTEM HUB */}
      <OfficialLinks />

      {/* 2. ART & VISUAL IDENTITY GALLERY */}
      <ArtGallery />

      {/* 3. ABOUT ARTIST DOSSIER */}
      <AboutArtist />

      {/* 4. BOOKINGS & OFFERS PORTAL */}
      <BookingOffers />

      {/* AI BOOKING & ALBUM ASSISTANT */}
      <AIChat />

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 py-12 md:py-16 bg-[#090a18] backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div>
              <div className="font-heading text-2xl md:text-3xl font-bold tracking-tighter text-white mb-1">
                RAW B // MR SLETNER — LUNATIC
              </div>
              <p className="text-xs font-mono text-gray-400">
                the long awaited new album from Raw B available soon. • Fly By Night Productions
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 text-xs font-mono">
              <span className="text-white/60">Official Booking & Management:</span>
              <a 
                href={`mailto:${ARTIST_BIO.artistEmail}`}
                className="text-[#a8fbd3] hover:underline font-bold"
              >
                {ARTIST_BIO.artistEmail}
              </a>
            </div>
          </div>

          {/* Footer Quick Links Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap justify-center md:justify-between items-center gap-4 text-xs font-mono text-white/50">
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <a href="https://linktr.ee/mrsletner" target="_blank" rel="noopener noreferrer" className="hover:text-[#a8fbd3] transition-colors">
                Linktree
              </a>
              <span>•</span>
              <a href="https://www.soundon.global/bio/rawb" target="_blank" rel="noopener noreferrer" className="hover:text-[#a8fbd3] transition-colors">
                SoundOn
              </a>
              <span>•</span>
              <a href="https://therawb.bandcamp.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#a8fbd3] transition-colors">
                Bandcamp
              </a>
              <span>•</span>
              <a href="https://kaleidoskulls.dashery.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#a8fbd3] transition-colors">
                KaleidoSkulls
              </a>
              <span>•</span>
              <a href="https://www.mistersletner.redbubble.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#a8fbd3] transition-colors">
                Redbubble
              </a>
              <span>•</span>
              <a href="https://www.instagram.com/mistersletner/" target="_blank" rel="noopener noreferrer" className="hover:text-[#a8fbd3] transition-colors">
                Instagram
              </a>
              <span>•</span>
              <a href="http://www.youtube.com/@MisterSletner" target="_blank" rel="noopener noreferrer" className="hover:text-[#a8fbd3] transition-colors">
                YouTube
              </a>
            </div>

            <div>
              © {new Date().getFullYear()} Raw B / Mr. Sletner. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
