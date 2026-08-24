/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Disc, Zap, Award, Compass, Music2, Sparkles, Terminal, Sliders, Radio, Cpu, Layers } from 'lucide-react';
import { ARTIST_BIO } from '../data/albumData';

const AboutArtist: React.FC = () => {
  return (
    <section id="about" className="relative z-10 py-24 md:py-32 px-4 md:px-8 border-t border-white/10 bg-black/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Visual Profile Block (5 cols) */}
          <div className="lg:col-span-5 relative lg:sticky lg:top-24">
            <div className="relative rounded-3xl p-8 md:p-10 border border-white/15 bg-gradient-to-br from-[#1c1d3f] via-[#151630] to-[#0d0e20] shadow-2xl overflow-hidden">
              
              {/* Abstract Glowing Aura */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#4fb7b3]/20 rounded-full blur-[50px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#637ab9]/20 rounded-full blur-[40px] pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#a8fbd3] uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    Artist Dossier
                  </span>
                  <span className="text-xs font-mono text-[#4fb7b3] font-bold">
                    Active Since {ARTIST_BIO.stats.activeSince}
                  </span>
                </div>

                <div>
                  <h3 className="text-4xl md:text-5xl font-heading font-black text-white uppercase tracking-tighter">
                    {ARTIST_BIO.name}
                  </h3>
                  <p className="text-xs font-mono text-gray-400 mt-0.5">
                    {ARTIST_BIO.stageName} • {ARTIST_BIO.location}
                  </p>
                  <p className="text-xs font-mono text-[#a8fbd3] tracking-wider uppercase mt-1">
                    {ARTIST_BIO.productionBanner}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/50 border border-white/10">
                  <p className="text-xs font-mono text-[#a8fbd3] italic leading-relaxed">
                    "{ARTIST_BIO.tagline}"
                  </p>
                </div>

                {/* Discography & Vault Key Numbers */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-2xl md:text-3xl font-heading font-black text-white block">
                      {ARTIST_BIO.stats.releasedAlbums}
                    </span>
                    <span className="text-[10px] font-mono uppercase text-gray-400">
                      Released Albums
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-2xl md:text-3xl font-heading font-black text-[#a8fbd3] block">
                      {ARTIST_BIO.stats.vaultTracks}
                    </span>
                    <span className="text-[10px] font-mono uppercase text-gray-400">
                      Vault Tracks
                    </span>
                  </div>
                </div>

                {/* Production Gear Callout */}
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-[#4fb7b3] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-mono uppercase font-bold text-white block">
                      Hardware Weapon of Choice
                    </span>
                    <p className="text-xs text-gray-300 font-light mt-0.5">
                      {ARTIST_BIO.hardware}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#booking"
                    className="w-full py-3.5 rounded-xl font-heading font-bold uppercase tracking-wider text-xs bg-white text-black hover:bg-[#a8fbd3] transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Submit Booking Offer for Raw B</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Biography & Artistry Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-mono text-[#a8fbd3] tracking-widest uppercase font-bold block mb-3">
                Pacific Northwest Underground Pioneer
              </span>
              <h2 className="text-3xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-tight">
                Defying <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3]">Categorization</span>
              </h2>
            </div>

            {/* Formatted Bio Paragraphs */}
            <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed font-light">
              <p>
                <strong className="text-white font-medium">Mr. Sletner—often known to the stage as Raw B—</strong> is a true musical anomaly hailing from the Pacific Northwest. Active since the release of his debut album in 1998, this Washington-based hip-hop and electronic musician, artist, and producer has spent decades defying categorization.
              </p>
              <p>
                Seamlessly fusing hip-hop with electronic soundscapes, his work is defined by a distinct blend of originality, intellect, humor, unapologetic honesty, and witty lyricism.
              </p>
              <p>
                An artist’s artist and a lifetime musician, his sheer output is staggering. He has released over <strong className="text-[#a8fbd3] font-medium">30 albums</strong> while cultivating a massive vault of more than <strong className="text-[#a8fbd3] font-medium">30,000 unreleased tracks</strong> under his <strong className="text-white font-medium">Fly By Night Productions</strong> banner. Armed with an Akai MPC for tactile pad sampling and beat sequencing, he navigates a wildly diverse sonic landscape.
              </p>
            </div>

            {/* Sonic Spectrum & Fusion Badges */}
            <div className="p-6 rounded-3xl bg-black/40 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <Sliders className="w-4 h-4 text-[#a8fbd3]" />
                <h4 className="font-heading font-bold text-sm uppercase tracking-wider">
                  The Sonic Palette
                </h4>
              </div>
              <p className="text-xs text-gray-400 font-light">
                His primary genres read like a roadmap to the underground's future:
              </p>
              <div className="flex flex-wrap gap-2">
                {ARTIST_BIO.genres.map((genre, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 text-white hover:border-[#a8fbd3] hover:text-[#a8fbd3] transition-colors"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Live Performance & Studio Prowess */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#a8fbd3]">
                  <Mic className="w-5 h-5" />
                  <h4 className="font-heading font-bold text-sm uppercase text-white">Razor-Sharp Cadence</h4>
                </div>
                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  Decades of relentless microphone craft, multi-syllabic rhyme schemes, witty storytelling, and unmatched intellectual flow.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#4fb7b3]">
                  <Zap className="w-5 h-5" />
                  <h4 className="font-heading font-bold text-sm uppercase text-white">MPC Pad Mastery</h4>
                </div>
                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  Tactile pad sampling and dynamic live beat manipulation delivering explosive energy on stage and in the studio.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutArtist;
