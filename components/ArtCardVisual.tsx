/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { ArtPiece } from '../types';
import { Sparkles, Music, Disc, Radio, Eye, Layers, Mic, Volume2 } from 'lucide-react';

interface ArtCardVisualProps {
  art: ArtPiece;
  isModal?: boolean;
}

export const ArtCardVisual: React.FC<ArtCardVisualProps> = ({ art, isModal = false }) => {
  // If user uploaded an image, show that
  if (art.imageUrl) {
    return (
      <img
        src={art.imageUrl}
        alt={art.title}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${isModal ? 'max-h-[70vh] rounded-2xl' : 'group-hover:scale-105 transition-transform duration-700'}`}
      />
    );
  }

  // Visual piece 1: Spokane Grind (Lyrical Typography Beanie Portrait)
  if (art.id === 'art-spokane-grind') {
    return (
      <div className="relative w-full h-full bg-[#09090e] p-6 flex flex-col justify-between overflow-hidden text-white font-mono select-none">
        {/* Subtle Dark Background Vignette & Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-36 h-36 bg-white/10 rounded-full blur-[40px] pointer-events-none" />

        {/* Top Beanie Representation with Lyrics */}
        <div className="relative z-10 space-y-1 text-center">
          <div className="inline-block px-2.5 py-0.5 rounded bg-white text-black font-black text-[10px] tracking-widest uppercase mb-1">
            ADIDAS BEANIE • LYRICAL WEAVE
          </div>
          <div className="text-[11px] leading-tight text-white/90 font-bold uppercase tracking-wider">
            "GONNA STOP MY SHINE • RECOGNIZE GRIND"
          </div>
          <div className="text-[9px] leading-tight text-white/70 tracking-widest">
            DON'T MEAN I AIN'T GOT NOTHIN TO PROVE • SPOKANE
          </div>
        </div>

        {/* Center Face & Eye Focus composed of Verse */}
        <div className="relative z-10 my-auto text-center space-y-1.5 py-2">
          <div className="text-[10px] text-gray-300 font-medium leading-relaxed max-w-[280px] mx-auto">
            "PEOPLE SPEND MORE TIME HOLDIN' YOU BACK THAN MOVIN' THEMSELVES"
          </div>
          <div className="text-[12px] font-black text-white tracking-widest py-1 border-y border-white/20 bg-white/5">
            FLY BY NIGHT FOREVER • BURN BRIGHT
          </div>
          <div className="text-[9px] text-gray-400 leading-tight">
            "BOTH EYES WIDE ON THE PRIZE • WILL NOT BE DENIED"
          </div>
        </div>

        {/* Beard & Chin Typography Block */}
        <div className="relative z-10 space-y-0.5 text-center pt-1 border-t border-white/10">
          <div className="text-[9px] text-white/60 tracking-wider">
            HEAVY WITH A LEVEL HEAD • REMEMBER WHAT THE WISE SAID
          </div>
          <div className="text-[10px] font-bold text-white tracking-widest uppercase">
            TAILOR MADE • 30+ ALBUMS • RAW B
          </div>
        </div>
      </div>
    );
  }

  // Visual piece 2: KaleidoSkull (Cyber Sonic Resonance)
  if (art.id === 'art-kaleidoskulls-sonic') {
    return (
      <div className="relative w-full h-full bg-[#050b14] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
        {/* Cyan Neon Glow Aura */}
        <div className="absolute w-44 h-44 rounded-full bg-[#00f0ff]/20 blur-[50px] animate-pulse" />
        
        {/* Background Grid & Equalizer Lines */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#00f0ff_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Skull & DJ Headphone SVG Visual */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative p-5 rounded-3xl bg-[#0c1a30]/80 border border-[#00f0ff]/40 shadow-[0_0_30px_rgba(0,240,255,0.25)]">
            <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-[#00f0ff] fill-none stroke-[2.5]">
              {/* Headphone Arch */}
              <path d="M 20,50 A 30,30 0 0,1 80,50" className="stroke-[#00f0ff] stroke-[3]" />
              {/* Left & Right Ear Cushions */}
              <rect x="12" y="44" width="12" height="24" rx="6" className="fill-[#00f0ff]/20 stroke-[#00f0ff]" />
              <rect x="76" y="44" width="12" height="24" rx="6" className="fill-[#00f0ff]/20 stroke-[#00f0ff]" />
              {/* Cranial Outline */}
              <path d="M 28,48 C 28,26 72,26 72,48 C 72,60 64,68 64,74 L 36,74 C 36,68 28,60 28,48 Z" className="fill-[#051329]/80 stroke-[#00f0ff]" />
              {/* Starry Galaxy Forehead Waves */}
              <path d="M 36,36 Q 50,28 64,36" className="stroke-[#00f0ff]/80 stroke-[1.5]" />
              <circle cx="50" cy="38" r="2" className="fill-[#00f0ff]" />
              {/* Eye Orbits */}
              <circle cx="40" cy="52" r="5" className="fill-[#00f0ff]/40 stroke-[#00f0ff]" />
              <circle cx="60" cy="52" r="5" className="fill-[#00f0ff]/40 stroke-[#00f0ff]" />
              {/* Nasal cavity */}
              <path d="M 50,60 L 47,66 L 53,66 Z" className="fill-[#00f0ff]" />
              {/* Teeth */}
              <line x1="42" y1="74" x2="42" y2="79" className="stroke-[#00f0ff]" />
              <line x1="50" y1="74" x2="50" y2="79" className="stroke-[#00f0ff]" />
              <line x1="58" y1="74" x2="58" y2="79" className="stroke-[#00f0ff]" />
            </svg>
          </div>

          <div className="mt-3 text-center">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-[#00f0ff] block">
              KALEIDOSKULLS
            </span>
            <span className="text-[10px] font-mono text-white/60 tracking-wider">
              Aural Sonic Frequencies
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Visual piece 3: KaleidoSkull (Cosmic Third Eye)
  if (art.id === 'art-kaleidoskulls-thirdeye') {
    return (
      <div className="relative w-full h-full bg-[#080b1e] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
        {/* Blue & Violet Aura */}
        <div className="absolute w-44 h-44 rounded-full bg-[#60a5fa]/20 blur-[50px]" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative p-5 rounded-3xl bg-[#111638]/90 border border-[#60a5fa]/40 shadow-[0_0_30px_rgba(96,165,250,0.25)]">
            <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-[#60a5fa] fill-none stroke-[2.2]">
              {/* Headphone Arch */}
              <path d="M 22,50 A 28,28 0 0,1 78,50" className="stroke-[#93c5fd] stroke-[3]" />
              <rect x="14" y="44" width="10" height="22" rx="5" className="fill-[#60a5fa]/20 stroke-[#60a5fa]" />
              <rect x="76" y="44" width="10" height="22" rx="5" className="fill-[#60a5fa]/20 stroke-[#60a5fa]" />
              {/* Cranial Shell */}
              <path d="M 28,48 C 28,28 72,28 72,48 C 72,62 64,68 64,74 L 36,74 C 36,68 28,62 28,48 Z" className="fill-[#0e1333]/90 stroke-[#60a5fa]" />
              {/* Third Eye Pyramid in Forehead */}
              <polygon points="50,30 40,42 60,42" className="stroke-[#93c5fd] stroke-[1.5] fill-[#60a5fa]/20" />
              <circle cx="50" cy="37" r="2.5" className="fill-[#ffffff]" />
              {/* Crescent Moon Left Eye & Vortex Right Eye */}
              <path d="M 42,50 A 4,4 0 0,0 38,58 A 6,6 0 0,1 42,50" className="fill-[#60a5fa]" />
              <circle cx="60" cy="54" r="4.5" className="stroke-[#60a5fa] stroke-[1.5]" />
              <circle cx="60" cy="54" r="1.5" className="fill-[#60a5fa]" />
              {/* Lightning Bolt Chin Crest */}
              <polyline points="48,74 53,78 47,81 52,86" className="stroke-[#93c5fd] stroke-[1.8]" />
            </svg>
          </div>

          <div className="mt-3 text-center">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-[#93c5fd] block">
              COSMIC THIRD EYE
            </span>
            <span className="text-[10px] font-mono text-white/60 tracking-wider">
              Clockwork & Crescent Moon
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Visual piece 4: Hello My Friend the Moon (Mr. Sletner on Crescent Moon)
  if (art.id === 'art-sletner-moon') {
    return (
      <div className="relative w-full h-full bg-[#0d0f1a] flex flex-col items-center justify-between p-6 overflow-hidden select-none border-b border-white/5">
        <div className="absolute top-2 right-2 w-32 h-32 bg-[#e0e7ff]/10 rounded-full blur-[40px]" />
        
        {/* Floating Stars and Notes */}
        <div className="w-full flex justify-between text-xs font-mono text-white/40 pt-1">
          <span className="flex items-center gap-1">♪ ♫ • °</span>
          <span className="tracking-widest uppercase text-[10px] text-[#a8fbd3]">Track 09 Concept</span>
        </div>

        {/* Vintage Moon & Suited Silhouette SVG */}
        <div className="relative z-10 py-3 flex items-center justify-center">
          <svg viewBox="0 0 120 100" className="w-32 h-28">
            {/* Giant Crescent Moon */}
            <path
              d="M 40,15 A 38,38 0 1,0 85,85 A 32,32 0 1,1 40,15 Z"
              className="fill-none stroke-white stroke-[2.5]"
            />
            {/* Moon craters */}
            <circle cx="48" cy="40" r="3" className="fill-none stroke-white/40 stroke-1" />
            <circle cx="62" cy="65" r="4" className="fill-none stroke-white/40 stroke-1" />
            {/* Mr. Sletner Suited Figure sitting on the curve */}
            <circle cx="48" cy="22" r="4.5" className="fill-white" /> {/* Head */}
            <path d="M 44,18 L 52,18 L 50,15 Z" className="fill-white" /> {/* Fedora brim */}
            <line x1="48" y1="26" x2="48" y2="40" className="stroke-white stroke-[3.5]" /> {/* Torso */}
            <line x1="48" y1="40" x2="40" y2="48" className="stroke-white stroke-[2.5]" /> {/* Left Leg */}
            <line x1="48" y1="40" x2="52" y2="52" className="stroke-white stroke-[2.5]" /> {/* Right Leg */}
            <line x1="48" y1="30" x2="55" y2="26" className="stroke-white stroke-[2]" /> {/* Arm holding cigarette */}
            {/* Smoke plume */}
            <path d="M 56,25 Q 60,20 58,15 T 64,10" className="fill-none stroke-white/60 stroke-[1.2] stroke-dasharray-[2,2]" />
          </svg>
        </div>

        <div className="text-center z-10">
          <h5 className="font-heading font-black text-white uppercase text-sm tracking-wide">
            "HELLO MY FRIEND THE MOON"
          </h5>
          <p className="text-[10px] font-mono text-gray-400 italic">
            I've got stories I could tell you that I'm sure would make you smile
          </p>
        </div>
      </div>
    );
  }

  // Visual piece 5: Spectrum of Self (Piano Suspenders & Paint Splash)
  if (art.id === 'art-sletner-chromatic') {
    return (
      <div className="relative w-full h-full bg-[#12121e] flex flex-col justify-between p-6 overflow-hidden select-none">
        {/* Paint Splatter Gradients */}
        <div className="absolute -top-10 -left-10 w-48 h-48 bg-[#f97316]/30 rounded-full blur-[40px]" />
        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#0284c7]/30 rounded-full blur-[40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#ec4899]/20 rounded-full blur-[35px]" />

        {/* Header Bar */}
        <div className="relative z-10 flex justify-between items-center text-[10px] font-mono uppercase text-white/60">
          <span>POP-ART COLLAGE</span>
          <span className="text-[#f97316] font-bold">MULTI-EXPOSURE</span>
        </div>

        {/* Piano Suspenders Graphic */}
        <div className="relative z-10 my-auto flex items-center justify-center gap-4 py-2">
          {/* Left Piano Suspender Strip */}
          <div className="h-28 w-6 bg-white border border-black rounded flex flex-col overflow-hidden shadow-lg">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="flex-1 border-b border-black relative">
                {i % 2 === 0 && <div className="absolute top-0 right-0 w-3 h-2 bg-black" />}
              </div>
            ))}
          </div>

          {/* Central Fedora Silhouette */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-4 bg-white rounded-full mb-1" />
            <div className="w-10 h-7 bg-white rounded-t-lg" />
            <div className="w-6 h-3 bg-[#f97316] rounded-sm mt-1" /> {/* Bowtie */}
          </div>

          {/* Right Piano Suspender Strip */}
          <div className="h-28 w-6 bg-white border border-black rounded flex flex-col overflow-hidden shadow-lg">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="flex-1 border-b border-black relative">
                {i % 2 === 1 && <div className="absolute top-0 right-0 w-3 h-2 bg-black" />}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center">
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
            PIANO SUSPENDERS & FEDORA
          </span>
          <span className="text-[9px] font-mono text-[#f97316]">
            Tri-Color Neon Wash Overlay
          </span>
        </div>
      </div>
    );
  }

  // Visual piece 6: The Blue Seraph (Spread Wings)
  if (art.id === 'art-blue-seraph') {
    return (
      <div className="relative w-full h-full bg-[#050f1f] flex flex-col items-center justify-between p-6 overflow-hidden select-none">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0284c7]/20 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#38bdf8]/20 rounded-full blur-[45px]" />

        <div className="w-full flex justify-between text-[10px] font-mono text-[#38bdf8]">
          <span>THE BLUE SERAPH</span>
          <span>CYBER WINGS</span>
        </div>

        {/* Wings SVG */}
        <div className="relative z-10 py-2">
          <svg viewBox="0 0 160 80" className="w-44 h-24 stroke-[#38bdf8] fill-none stroke-[2]">
            {/* Left Wing */}
            <path d="M 80,40 Q 50,10 10,25 Q 40,40 50,55 Q 65,50 80,40" className="fill-[#0284c7]/20 stroke-[#38bdf8]" />
            <path d="M 70,36 Q 45,20 20,32" className="stroke-[#7dd3fc] stroke-[1.2]" />
            <path d="M 75,42 Q 55,30 30,42" className="stroke-[#7dd3fc] stroke-[1.2]" />
            {/* Right Wing */}
            <path d="M 80,40 Q 110,10 150,25 Q 120,40 110,55 Q 95,50 80,40" className="fill-[#0284c7]/20 stroke-[#38bdf8]" />
            <path d="M 90,36 Q 115,20 140,32" className="stroke-[#7dd3fc] stroke-[1.2]" />
            <path d="M 85,42 Q 105,30 130,42" className="stroke-[#7dd3fc] stroke-[1.2]" />
            {/* Center Standing Suited Figure */}
            <circle cx="80" cy="30" r="3.5" className="fill-white" />
            <line x1="80" y1="34" x2="80" y2="58" className="stroke-white stroke-[3]" />
            <line x1="80" y1="58" x2="74" y2="74" className="stroke-white stroke-[2]" />
            <line x1="80" y1="58" x2="86" y2="74" className="stroke-white stroke-[2]" />
          </svg>
        </div>

        <div className="text-center z-10">
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
            SPREAD WINGS BLUEPRINT
          </span>
          <span className="text-[10px] font-mono text-[#38bdf8]">
            Electric Cyan Feather Matrix
          </span>
        </div>
      </div>
    );
  }

  // Visual piece 7: Fly By Night Ascension (Sepia Levitating)
  if (art.id === 'art-fly-by-night-ascension') {
    return (
      <div className="relative w-full h-full bg-[#181512] flex flex-col items-center justify-between p-6 overflow-hidden select-none">
        <div className="absolute w-44 h-44 rounded-full bg-[#d6c7b2]/15 blur-[40px] pointer-events-none" />

        <div className="w-full flex justify-between text-[10px] font-mono text-[#d6c7b2]">
          <span>SEPIA CINEMATIC</span>
          <span>AERIAL ASCENSION</span>
        </div>

        <div className="relative z-10 py-2 text-center">
          <svg viewBox="0 0 140 80" className="w-40 h-24 stroke-[#d6c7b2] fill-none stroke-[2]">
            {/* Outstretched Wings in Sepia */}
            <path d="M 70,35 C 50,5 20,20 10,40 C 35,45 55,50 70,35" className="fill-[#d6c7b2]/10 stroke-[#d6c7b2]" />
            <path d="M 70,35 C 90,5 120,20 130,40 C 105,45 85,50 70,35" className="fill-[#d6c7b2]/10 stroke-[#d6c7b2]" />
            {/* Levitating Figure */}
            <circle cx="70" cy="24" r="3.5" className="fill-[#d6c7b2]" />
            <line x1="70" y1="28" x2="70" y2="52" className="stroke-[#d6c7b2] stroke-[3]" />
            <line x1="70" y1="52" x2="66" y2="68" className="stroke-[#d6c7b2] stroke-[2]" />
            <line x1="70" y1="52" x2="74" y2="68" className="stroke-[#d6c7b2] stroke-[2]" />
            {/* Outstretched Arms */}
            <line x1="56" y1="36" x2="84" y2="36" className="stroke-[#d6c7b2] stroke-[2.5]" />
          </svg>
        </div>

        <div className="text-center z-10">
          <span className="text-xs font-mono font-bold text-[#d6c7b2] uppercase tracking-wider block">
            CELESTIAL LEVITATION
          </span>
          <span className="text-[10px] font-mono text-gray-400">
            Dust Particle & Horizon Atmosphere
          </span>
        </div>
      </div>
    );
  }

  // Visual piece 8: Underground Angel (Live Stage Skyline)
  if (art.id === 'art-underground-angel-live') {
    return (
      <div className="relative w-full h-full bg-[#0b1717] flex flex-col items-center justify-between p-6 overflow-hidden select-none">
        <div className="absolute w-44 h-44 rounded-full bg-[#2dd4bf]/20 blur-[45px] pointer-events-none" />

        <div className="w-full flex justify-between text-[10px] font-mono text-[#2dd4bf]">
          <span>LIVE HIGH ALTITUDE</span>
          <span>STAGE PERFORMANCE</span>
        </div>

        {/* Live Stage with Mic and Wing Backdrop */}
        <div className="relative z-10 py-2">
          <svg viewBox="0 0 150 80" className="w-40 h-24 stroke-[#2dd4bf] fill-none stroke-[2]">
            {/* City Skyline Grid in Background */}
            <line x1="10" y1="70" x2="140" y2="70" className="stroke-[#2dd4bf]/40 stroke-1" />
            <rect x="20" y="55" width="12" height="15" className="stroke-[#2dd4bf]/30 stroke-1" />
            <rect x="36" y="48" width="10" height="22" className="stroke-[#2dd4bf]/30 stroke-1" />
            <rect x="105" y="50" width="14" height="20" className="stroke-[#2dd4bf]/30 stroke-1" />
            <rect x="123" y="58" width="10" height="12" className="stroke-[#2dd4bf]/30 stroke-1" />
            {/* Hand-Drawn Angel Wing Mural on Stage Curtain */}
            <path d="M 75,30 C 50,15 25,25 30,50" className="stroke-[#2dd4bf]/70 stroke-[1.8] stroke-dasharray-[3,2]" />
            <path d="M 75,30 C 100,15 125,25 120,50" className="stroke-[#2dd4bf]/70 stroke-[1.8] stroke-dasharray-[3,2]" />
            {/* Raw B at the Mic */}
            <circle cx="75" cy="38" r="4" className="fill-[#2dd4bf]" /> {/* Bucket Hat / Head */}
            <line x1="75" y1="42" x2="75" y2="66" className="stroke-[#2dd4bf] stroke-[3]" />
            <line x1="75" y1="66" x2="69" y2="70" className="stroke-[#2dd4bf] stroke-[2.5]" />
            <line x1="75" y1="66" x2="81" y2="70" className="stroke-[#2dd4bf] stroke-[2.5]" />
            {/* Mic stand */}
            <line x1="82" y1="36" x2="82" y2="70" className="stroke-white stroke-1" />
            <circle cx="82" cy="36" r="1.5" className="fill-white" />
          </svg>
        </div>

        <div className="text-center z-10">
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
            UNDERGROUND ANGEL
          </span>
          <span className="text-[10px] font-mono text-[#2dd4bf]">
            Live at Mic with City Skyline View
          </span>
        </div>
      </div>
    );
  }

  // Visual piece 9: Nocturnal Grid (Under the Lights)
  return (
    <div className="relative w-full h-full bg-[#0a0d14] flex flex-col items-center justify-between p-6 overflow-hidden select-none">
      <div className="absolute w-44 h-44 rounded-full bg-[#94a3b8]/20 blur-[40px] pointer-events-none" />

      <div className="w-full flex justify-between text-[10px] font-mono text-gray-400">
        <span>STREET PHOTOGRAPHY</span>
        <span>NOCTURNAL GRID</span>
      </div>

      {/* Observation Balcony & Dome Geometric Grid */}
      <div className="relative z-10 py-2">
        <svg viewBox="0 0 140 80" className="w-40 h-24 stroke-[#94a3b8] fill-none stroke-[2]">
          {/* Glowing Dome Arch Structure */}
          <path d="M 20,60 A 50,45 0 0,1 120,60" className="stroke-[#94a3b8]/70 stroke-[2]" />
          <line x1="70" y1="15" x2="70" y2="60" className="stroke-[#94a3b8]/40 stroke-1 stroke-dasharray-[2,2]" />
          <line x1="45" y1="28" x2="70" y2="60" className="stroke-[#94a3b8]/40 stroke-1 stroke-dasharray-[2,2]" />
          <line x1="95" y1="28" x2="70" y2="60" className="stroke-[#94a3b8]/40 stroke-1 stroke-dasharray-[2,2]" />
          {/* Railing */}
          <line x1="15" y1="58" x2="125" y2="58" className="stroke-white stroke-[2]" />
          {/* Man leaning back from behind */}
          <circle cx="70" cy="44" r="4" className="fill-white" />
          <line x1="70" y1="48" x2="70" y2="68" className="stroke-white stroke-[3.5]" />
          <line x1="62" y1="54" x2="78" y2="54" className="stroke-white stroke-[2.5]" /> {/* Arms on railing */}
        </svg>
      </div>

      <div className="text-center z-10">
        <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
          NOCTURNAL PERSPECTIVE
        </span>
        <span className="text-[10px] font-mono text-gray-400">
          Geometric Light Grid Silhouette
        </span>
      </div>
    </div>
  );
};
