/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Link2, 
  Radio, 
  Disc, 
  Headphones, 
  Youtube, 
  Instagram, 
  Facebook, 
  ShoppingBag, 
  Sparkles, 
  ExternalLink, 
  Copy, 
  Check, 
  Share2,
  Globe,
  Flame
} from 'lucide-react';
import { OFFICIAL_LINKS, OfficialLink } from '../data/albumData';

const OfficialLinks: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', 'Hub', 'Music & Audio', 'Video & Visuals', 'Merch & Art', 'Social'];

  const filteredLinks = OFFICIAL_LINKS.filter(link => {
    if (selectedCategory === 'All') return true;
    return link.category === selectedCategory;
  });

  const handleCopyLink = (link: OfficialLink, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(link.url);
    setCopiedId(link.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'youtube':
        return <Youtube className="w-5 h-5 text-red-400" />;
      case 'instagram':
        return <Instagram className="w-5 h-5 text-pink-400" />;
      case 'facebook':
        return <Facebook className="w-5 h-5 text-blue-400" />;
      case 'soundcloud':
        return <Headphones className="w-5 h-5 text-orange-400" />;
      case 'bandcamp':
        return <Disc className="w-5 h-5 text-[#4fb7b3]" />;
      case 'soundon':
        return <Radio className="w-5 h-5 text-[#1DB954]" />;
      case 'redbubble':
        return <ShoppingBag className="w-5 h-5 text-rose-400" />;
      case 'dashery':
        return <Sparkles className="w-5 h-5 text-[#a8fbd3]" />;
      case 'linktree':
        return <Link2 className="w-5 h-5 text-emerald-400" />;
      default:
        return <Globe className="w-5 h-5 text-gray-300" />;
    }
  };

  return (
    <section id="links" className="relative z-10 py-20 md:py-28 px-4 md:px-8 border-t border-white/10 bg-[#090a18]/90 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[#a8fbd3]/15 text-[#a8fbd3] border border-[#a8fbd3]/30 tracking-widest uppercase flex items-center gap-2">
                <Share2 className="w-3.5 h-3.5" />
                Official Links & Social Ecosystem
              </span>
              <span className="text-xs font-mono text-white/50">
                Mr. Sletner • Raw B • KaleidoSkulls
              </span>
            </div>
            
            <h2 className="text-3xl md:text-6xl font-heading font-black text-white uppercase tracking-tight leading-none">
              Connect & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">Explore</span>
            </h2>
            
            <p className="text-gray-300 text-sm md:text-base max-w-2xl mt-4 font-light leading-relaxed">
              Official streaming channels, video broadcasts, merchandise stores, and social feeds across the Mr. Sletner & Raw B creative universe.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all border ${
                  selectedCategory === cat
                    ? 'bg-white text-black border-white font-bold shadow-lg shadow-white/10'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Key Portals Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          
          {/* Linktree Hub */}
          <a
            href="https://linktr.ee/mrsletner"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-[#14152d] to-[#0c0d1d] border border-emerald-500/30 hover:border-emerald-400 transition-all shadow-xl hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <Link2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                Master Hub
              </span>
            </div>
            <h3 className="font-heading font-bold text-lg text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
              <span>Linktree</span>
              <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-emerald-300 transition-colors" />
            </h3>
            <p className="text-xs text-gray-300 font-light mt-1">
              @mrsletner master links, music releases & quick portals
            </p>
          </a>

          {/* KaleidoSkulls Dashery Merch */}
          <a
            href="https://kaleidoskulls.dashery.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-[#14152d] to-[#0c0d1d] border border-purple-500/30 hover:border-purple-400 transition-all shadow-xl hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/40">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-purple-400 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                Apparel
              </span>
            </div>
            <h3 className="font-heading font-bold text-lg text-white group-hover:text-purple-300 transition-colors flex items-center gap-1.5">
              <span>KaleidoSkulls Dashery</span>
              <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-purple-300 transition-colors" />
            </h3>
            <p className="text-xs text-gray-300 font-light mt-1">
              Official KaleidoSkulls streetwear, hoodies & visionary drops
            </p>
          </a>

          {/* Redbubble Art Shop */}
          <a
            href="https://www.mistersletner.redbubble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-2xl bg-gradient-to-br from-rose-950/40 via-[#14152d] to-[#0c0d1d] border border-rose-500/30 hover:border-rose-400 transition-all shadow-xl hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-rose-400 px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">
                Art & Merch
              </span>
            </div>
            <h3 className="font-heading font-bold text-lg text-white group-hover:text-rose-300 transition-colors flex items-center gap-1.5">
              <span>Mister Sletner Redbubble</span>
              <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-rose-300 transition-colors" />
            </h3>
            <p className="text-xs text-gray-300 font-light mt-1">
              Fine art canvas prints, stickers, graphic shirts & gear
            </p>
          </a>

        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLinks.map((link) => (
            <motion.div
              key={link.id}
              layout
              className="group relative p-4 rounded-2xl bg-[#14152d]/80 border border-white/10 hover:border-white/25 hover:bg-[#181938] transition-all flex items-center justify-between gap-3 shadow-md"
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 flex-1 min-w-0"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-105 transition-transform shrink-0">
                  {getPlatformIcon(link.platform)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-heading font-bold text-sm text-white group-hover:text-[#a8fbd3] transition-colors truncate">
                      {link.title}
                    </h4>
                    {link.highlight && (
                      <Flame className="w-3.5 h-3.5 text-[#a8fbd3] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs font-mono text-gray-400 truncate mt-0.5">
                    {link.handleOrNote}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={(e) => handleCopyLink(link, e)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                  title="Copy link to clipboard"
                >
                  {copiedId === link.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                  title="Open link"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OfficialLinks;
