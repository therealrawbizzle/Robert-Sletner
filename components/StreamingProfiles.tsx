/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, Disc3, ExternalLink, Music2, Sparkles, Layers, Volume2, ShieldCheck, PlayCircle, Clock } from 'lucide-react';
import { ARTIST_BIO } from '../data/albumData';

const StreamingProfiles: React.FC = () => {
  return (
    <section id="music" className="relative z-10 py-20 md:py-28 px-4 md:px-8 border-t border-white/10 bg-[#0c0d20]/95 backdrop-blur-2xl">
      <div id="streaming" className="max-w-7xl mx-auto">
        
        {/* Header & Upcoming Album Notification */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[#1DB954]/15 text-[#1DB954] border border-[#1DB954]/30 tracking-widest uppercase flex items-center gap-2">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                Official Music & Streaming
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-white/70">
                Fly By Night Productions
              </span>
            </div>
            
            <h2 className="text-3xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-none">
              Stream <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1DB954] via-[#a8fbd3] to-[#4fb7b3]">Raw B</span>
            </h2>
            
            <p className="text-gray-300 text-sm md:text-base max-w-2xl font-light leading-relaxed">
              Listen to Raw B’s official releases and archives on Spotify and Bandcamp. Stream the discography directly through the embedded widgets below, and follow to get notified the second <strong className="text-[#a8fbd3] font-medium">LUNATIC</strong> drops.
            </p>
          </div>

          {/* Bandcamp Follow Widget Box */}
          <div className="w-full lg:w-auto p-5 rounded-2xl bg-black/60 border border-white/15 backdrop-blur-md shadow-2xl flex flex-col items-center sm:items-start gap-3">
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-mono text-[#a8fbd3] uppercase tracking-widest font-bold flex items-center gap-1.5">
                <Disc3 className="w-4 h-4 text-[#a8fbd3]" />
                Bandcamp Official
              </span>
              <span className="text-[10px] font-mono text-white/40 uppercase">Direct Follow</span>
            </div>
            <div className="w-full sm:w-72 h-[50px] overflow-hidden rounded-xl border border-white/10 bg-black/40">
              <iframe
                title="Bandcamp Follow Raw B"
                scrolling="no"
                style={{ border: 0, width: '100%', height: '50px' }}
                src="https://bandcamp.com/band_follow_button_deluxe/2850974963"
              />
            </div>
          </div>
        </div>

        {/* LUNATIC Upcoming Status Banner */}
        <div className="mb-10 p-5 md:p-6 rounded-2xl bg-gradient-to-r from-[#14152d]/90 via-[#191b3b]/90 to-[#0e1026]/90 border border-[#a8fbd3]/20 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#a8fbd3]/10 border border-[#a8fbd3]/30 flex items-center justify-center text-[#a8fbd3] shrink-0">
              <Clock className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-black text-white text-base md:text-lg tracking-wide uppercase">
                  LUNATIC — In The Vault
                </span>
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#a8fbd3]/20 text-[#a8fbd3]">
                  Available Soon
                </span>
              </div>
              <p className="text-xs text-gray-300 font-light mt-0.5">
                The official master tracks for <strong className="text-white font-normal">LUNATIC</strong> are undergoing final sequencing. Stream Raw B's catalog below.
              </p>
            </div>
          </div>
          <a
            href="#booking"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-mono font-bold uppercase tracking-wider transition-all"
          >
            Inquire for Sync / Booking
          </a>
        </div>

        {/* Spotify Players Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Spotify Stream 1 - Raw B (6 cols) */}
          <div className="lg:col-span-6 space-y-4 bg-[#14152d] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1DB954]/20 border border-[#1DB954]/40 flex items-center justify-center text-[#1DB954]">
                  <Music2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-xl md:text-2xl text-white uppercase tracking-tight">
                    Raw B
                  </h3>
                  <span className="text-xs font-mono text-[#1DB954] font-bold">
                    Official Spotify Artist Profile
                  </span>
                </div>
              </div>
              <a
                href="https://open.spotify.com/artist/0Sp1zosqMCFPFVRLXKsOtm"
                target="_blank"
                rel="noreferrer noopener"
                className="px-3.5 py-2 rounded-xl bg-[#1DB954]/10 hover:bg-[#1DB954]/20 border border-[#1DB954]/30 text-xs font-mono text-white hover:text-[#1DB954] flex items-center gap-1.5 transition-all font-bold"
              >
                <span>Listen on Spotify</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-white/10 shadow-inner bg-black/60">
              <iframe
                data-testid="embed-iframe"
                style={{ borderRadius: '12px', border: 0 }}
                src="https://open.spotify.com/embed/artist/0Sp1zosqMCFPFVRLXKsOtm?utm_source=generator&si=1a330912a9124184"
                width="100%"
                height="380"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Raw B Spotify Artist Profile"
              />
            </div>
          </div>

          {/* Main Spotify Stream 2 - Mr Sletner (6 cols) */}
          <div className="lg:col-span-6 space-y-4 bg-[#14152d] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#4fb7b3]/20 border border-[#4fb7b3]/40 flex items-center justify-center text-[#4fb7b3]">
                  <Disc3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-black text-xl md:text-2xl text-white uppercase tracking-tight">
                    Mr Sletner
                  </h3>
                  <span className="text-xs font-mono text-[#4fb7b3] font-bold">
                    Official Spotify Artist Profile
                  </span>
                </div>
              </div>
              <a
                href="https://open.spotify.com/artist/3crPCy4UbttDYa2QGchCy0"
                target="_blank"
                rel="noreferrer noopener"
                className="px-3.5 py-2 rounded-xl bg-[#4fb7b3]/10 hover:bg-[#4fb7b3]/20 border border-[#4fb7b3]/30 text-xs font-mono text-white hover:text-[#4fb7b3] flex items-center gap-1.5 transition-all font-bold"
              >
                <span>Listen on Spotify</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-white/10 shadow-inner bg-black/60">
              <iframe
                data-testid="embed-iframe"
                style={{ borderRadius: '12px', border: 0 }}
                src="https://open.spotify.com/embed/artist/3crPCy4UbttDYa2QGchCy0?utm_source=generator&si=183ca56cd0374618"
                width="100%"
                height="380"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Mr Sletner Spotify Artist Profile"
              />
            </div>
          </div>

        </div>

        {/* Official Bandcamp Albums Grid */}
        <div className="mt-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#4fb7b3]/20 border border-[#4fb7b3]/40 flex items-center justify-center text-[#4fb7b3]">
                <Disc3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-heading font-black text-xl md:text-2xl text-white uppercase tracking-tight">
                  Bandcamp Releases & Albums
                </h3>
                <span className="text-xs font-mono text-gray-400">
                  Featured Official Projects by Raw B
                </span>
              </div>
            </div>

            <a
              href="https://therawb.bandcamp.com/"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#a8fbd3] hover:text-white transition-colors"
            >
              <span>View Full Discography on Bandcamp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. Cunning Linguist */}
            <div className="p-4 md:p-5 rounded-2xl bg-[#14152d]/90 border border-white/15 backdrop-blur-xl shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#a8fbd3]">
                  Album Release
                </span>
                <a
                  href="https://therawb.bandcamp.com/album/cunning-linguist"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[11px] font-mono text-white/60 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Bandcamp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full overflow-hidden rounded-xl bg-white/5 border border-white/10">
                <iframe
                  style={{ border: 0, width: '100%', height: '120px' }}
                  src="https://bandcamp.com/EmbeddedPlayer/album=3364835604/size=large/bgcol=ffffff/linkcol=0687f5/tracklist=false/artwork=small/transparent=true/"
                  seamless
                  title="cunning linguist by Raw B"
                >
                  <a href="https://therawb.bandcamp.com/album/cunning-linguist">
                    cunning linguist by Raw B
                  </a>
                </iframe>
              </div>
            </div>

            {/* 2. Analyze and Interpret */}
            <div className="p-4 md:p-5 rounded-2xl bg-[#14152d]/90 border border-white/15 backdrop-blur-xl shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4fb7b3]">
                  Album Release
                </span>
                <a
                  href="https://therawb.bandcamp.com/album/analyze-and-interpret"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[11px] font-mono text-white/60 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Bandcamp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full overflow-hidden rounded-xl bg-white/5 border border-white/10">
                <iframe
                  style={{ border: 0, width: '100%', height: '120px' }}
                  src="https://bandcamp.com/EmbeddedPlayer/album=2440859580/size=large/bgcol=ffffff/linkcol=0687f5/tracklist=false/artwork=small/transparent=true/"
                  seamless
                  title="analyze and interpret by Raw B"
                >
                  <a href="https://therawb.bandcamp.com/album/analyze-and-interpret">
                    analyze and interpret by Raw B
                  </a>
                </iframe>
              </div>
            </div>

            {/* 3. Dookie Trackshoes presents Tabula Rasa */}
            <div className="p-4 md:p-5 rounded-2xl bg-[#14152d]/90 border border-white/15 backdrop-blur-xl shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#637ab9]">
                  Featured Project
                </span>
                <a
                  href="https://therawb.bandcamp.com/album/dookie-trackshoes-presents-tabula-rasa"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[11px] font-mono text-white/60 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Bandcamp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full overflow-hidden rounded-xl bg-white/5 border border-white/10">
                <iframe
                  style={{ border: 0, width: '100%', height: '120px' }}
                  src="https://bandcamp.com/EmbeddedPlayer/album=3263255213/size=large/bgcol=ffffff/linkcol=0687f5/tracklist=false/artwork=small/transparent=true/"
                  seamless
                  title="Dookie Trackshoes presents Tabula Rasa by Raw B"
                >
                  <a href="https://therawb.bandcamp.com/album/dookie-trackshoes-presents-tabula-rasa">
                    Dookie Trackshoes presents &quot;Tabula Rasa&quot; by Raw B
                  </a>
                </iframe>
              </div>
            </div>

          </div>
        </div>

        {/* Vault stats banner */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-xl md:text-2xl font-heading font-black text-[#a8fbd3] block">
              {ARTIST_BIO.stats.releasedAlbums}
            </span>
            <span className="text-[11px] font-mono text-white/60 uppercase">
              Released Albums
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-xl md:text-2xl font-heading font-black text-white block">
              {ARTIST_BIO.stats.vaultTracks}
            </span>
            <span className="text-[11px] font-mono text-white/60 uppercase">
              Vault Unreleased
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-xl md:text-2xl font-heading font-black text-[#4fb7b3] block">
              Since {ARTIST_BIO.stats.activeSince}
            </span>
            <span className="text-[11px] font-mono text-white/60 uppercase">
              Pacific Northwest
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-xl md:text-2xl font-heading font-black text-[#1DB954] block">
              Spotify + Bandcamp
            </span>
            <span className="text-[11px] font-mono text-white/60 uppercase">
              Official Widgets
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default StreamingProfiles;
