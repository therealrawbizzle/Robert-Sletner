/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Plus, Eye, X, Image as ImageIcon, Sparkles, Layers, Palette, Trash2, ArrowUpRight, ShoppingBag, Youtube, ExternalLink, RotateCcw } from 'lucide-react';
import { ArtPiece } from '../types';
import { INITIAL_ARTWORKS } from '../data/albumData';
import { ArtCardVisual } from './ArtCardVisual';

interface ArtGalleryProps {
  onSelectArt?: (art: ArtPiece) => void;
}

const STORAGE_KEY = 'raw_b_custom_artworks_v2';

const ArtGallery: React.FC<ArtGalleryProps> = () => {
  const [artworks, setArtworks] = useState<ArtPiece[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load artworks from storage:", e);
    }
    return INITIAL_ARTWORKS;
  });

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedArt, setSelectedArt] = useState<ArtPiece | null>(null);
  const [targetArtId, setTargetArtId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(artworks));
    } catch (e) {
      console.error("Storage error:", e);
    }
  }, [artworks]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const resultDataUrl = uploadEvent.target?.result as string;
      if (!resultDataUrl) return;

      if (targetArtId) {
        // Replace existing art image
        setArtworks(prev => prev.map(art => {
          if (art.id === targetArtId) {
            return {
              ...art,
              imageUrl: resultDataUrl
            };
          }
          return art;
        }));
      } else {
        // Add new art piece
        const newPiece: ArtPiece = {
          id: `art-${Date.now()}`,
          title: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
          medium: 'Uploaded Custom Artwork / Concept',
          category: 'Visual Concept',
          description: 'Custom visual piece uploaded to the Raw B LUNATIC portfolio showcase.',
          imageUrl: resultDataUrl,
          abstractTheme: {
            primaryColor: '#a8fbd3',
            secondaryColor: '#31326f',
            patternType: 'cyber',
            glow: 'rgba(168, 251, 211, 0.4)'
          }
        };
        setArtworks(prev => [newPiece, ...prev]);
      }
      setTargetArtId(null);
    };
    reader.readAsDataURL(file);
  };

  const triggerUploadForExisting = (artId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTargetArtId(artId);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const triggerNewUpload = () => {
    setTargetArtId(null);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const removeUploadedImage = (artId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setArtworks(prev => prev.map(art => {
      if (art.id === artId) {
        const copy = { ...art };
        delete copy.imageUrl;
        return copy;
      }
      return art;
    }));
  };

  const resetArtworks = () => {
    setArtworks(INITIAL_ARTWORKS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
  };

  const categories = ['All', 'Cover Art', 'Visual Concept', 'Stage Visual', 'Merch Design', 'Photography'];

  const filteredArtworks = artworks.filter(a => {
    if (activeCategory === 'All') return true;
    return a.category === activeCategory;
  });

  return (
    <section id="art" className="relative z-10 py-24 md:py-32 px-4 md:px-8 bg-black/50 backdrop-blur-lg border-t border-white/10">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="image/*"
        className="hidden"
      />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#4fb7b3]/10 text-[#4fb7b3] border border-[#4fb7b3]/30 tracking-widest uppercase flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" />
                Visual Identity & Art
              </span>
              <span className="text-xs font-mono text-white/50 tracking-wider">
                Raw B / Mr. Sletner Creative Studio
              </span>
            </div>
            
            <h2 className="text-4xl md:text-7xl font-heading font-black text-white tracking-tight uppercase leading-none">
              Artistic <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">Vision</span>
            </h2>
            
            <p className="text-gray-300 text-base md:text-lg max-w-2xl mt-4 font-light leading-relaxed">
              Showcasing the complete visual concepts, KaleidoSkull iconography, lyrical typography portraits, stage levitations, and merch designs crafted for the <strong className="text-white font-medium">Mr. Sletner / Raw B</strong> universe.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* Upload Button */}
            <button
              onClick={triggerNewUpload}
              className="px-6 py-3.5 rounded-xl font-heading font-bold uppercase tracking-wider text-xs bg-gradient-to-r from-[#a8fbd3] to-[#4fb7b3] text-black hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#4fb7b3]/20"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Artwork</span>
            </button>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all border ${
                    activeCategory === cat
                      ? 'bg-white text-black border-white font-bold'
                      : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredArtworks.map((art) => (
            <motion.div
              key={art.id}
              layout
              whileHover={{ y: -8 }}
              onClick={() => setSelectedArt(art)}
              className="group relative rounded-3xl border border-white/10 bg-[#161732]/80 backdrop-blur-xl overflow-hidden cursor-pointer flex flex-col min-h-[480px] shadow-2xl transition-all duration-300 hover:border-white/30 hover:shadow-[#4fb7b3]/10"
            >
              {/* Art Canvas / Visual Display */}
              <div className="relative h-64 md:h-72 w-full overflow-hidden bg-gradient-to-br from-[#1f2048] to-[#0c0d1d] flex items-center justify-center border-b border-white/10">
                <ArtCardVisual art={art} />

                {/* Category Chip */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-black/70 text-[#a8fbd3] border border-white/20 backdrop-blur-md">
                    {art.category}
                  </span>
                </div>

                {/* Upload / Replace Action Badge */}
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                  {art.imageUrl && (
                    <button
                      onClick={(e) => removeUploadedImage(art.id, e)}
                      className="p-2 rounded-full bg-black/60 hover:bg-rose-600 text-white/70 hover:text-white transition-colors backdrop-blur-md border border-white/10"
                      title="Reset to default visual"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={(e) => triggerUploadForExisting(art.id, e)}
                    className="p-2 rounded-full bg-black/60 hover:bg-white text-white hover:text-black transition-colors backdrop-blur-md border border-white/10"
                    title="Upload or replace image file"
                  >
                    <Upload className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Art Info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wide group-hover:text-[#a8fbd3] transition-colors mb-2">
                    {art.title}
                  </h3>
                  <p className="text-xs font-mono text-[#4fb7b3] uppercase tracking-wider mb-3">
                    {art.medium}
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed font-light line-clamp-3">
                    {art.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/50 group-hover:text-white transition-colors mt-4">
                  <span>Click to view full detail</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Bar / Merch Fast Links */}
        <div className="mt-12 p-8 rounded-3xl border border-white/15 bg-gradient-to-r from-[#171838] via-[#101128] to-[#0c0d1e] backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-heading font-bold text-white text-lg uppercase tracking-wider flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-[#a8fbd3]" />
              Official Merch & Wearable Artworks
            </h4>
            <p className="text-sm text-gray-300 font-light max-w-xl">
              Get original KaleidoSkulls apparel on Dashery, and browse fine art prints, hoodies, and sticker series on Redbubble.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://kaleidoskulls.dashery.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-purple-600 hover:bg-purple-500 text-white transition-all flex items-center gap-2 shadow-lg shadow-purple-600/20"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>KaleidoSkulls Dashery</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://www.mistersletner.redbubble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-rose-600 hover:bg-rose-500 text-white transition-all flex items-center gap-2 shadow-lg shadow-rose-600/20"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Mr. Sletner Redbubble</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={triggerNewUpload}
              className="px-5 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white hover:text-black text-white transition-all border border-white/20 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Art</span>
            </button>
          </div>
        </div>

      </div>

      {/* Lightbox Detail Modal */}
      <AnimatePresence>
        {selectedArt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArt(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#171836] border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedArt(null)}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-colors border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Visual Frame */}
              <div className="w-full md:w-1/2 bg-black flex items-center justify-center min-h-[300px] md:min-h-[460px] p-6 relative overflow-hidden">
                <ArtCardVisual art={selectedArt} isModal={true} />
              </div>

              {/* Info Frame */}
              <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-between overflow-y-auto">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#a8fbd3] font-bold block mb-2">
                    {selectedArt.category}
                  </span>
                  
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-white uppercase mb-2">
                    {selectedArt.title}
                  </h3>
                  
                  <p className="text-xs font-mono text-[#4fb7b3] uppercase tracking-wider mb-6">
                    {selectedArt.medium}
                  </p>

                  <div className="h-px bg-white/10 w-full mb-6" />

                  <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light mb-6">
                    {selectedArt.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  {selectedArt.id.includes('kaleidoskulls') && (
                    <div className="flex flex-col sm:flex-row gap-2">
                      <a
                        href="https://kaleidoskulls.dashery.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-purple-600 hover:bg-purple-500 text-white transition-all flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Shop Dashery Merch</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="https://www.youtube.com/@KaleidoSkullVisuals"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-red-600/80 hover:bg-red-600 text-white transition-all flex items-center justify-center gap-2"
                      >
                        <Youtube className="w-4 h-4" />
                        <span>Visuals on YouTube</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  {selectedArt.id.includes('sletner') && (
                    <a
                      href="https://www.mistersletner.redbubble.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-rose-600 hover:bg-rose-500 text-white transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Visit Redbubble Store</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    onClick={(e) => {
                      triggerUploadForExisting(selectedArt.id, e);
                      setSelectedArt(null);
                    }}
                    className="w-full py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-[#a8fbd3] text-black hover:bg-white transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Upload className="w-4 h-4" />
                    {selectedArt.imageUrl ? 'Replace Artwork Image' : 'Upload Image File for this Piece'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ArtGallery;

