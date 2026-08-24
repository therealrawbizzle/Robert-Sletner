/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Disc3, Upload, Music, Flame, Sparkles, Check, ChevronRight, Mic2, Radio, Sliders } from 'lucide-react';
import { Track } from '../types';
import { audioEngine } from '../services/audioEngine';

interface MusicShowcaseProps {
  tracks: Track[];
  onTracksUpdated: (newTracks: Track[]) => void;
  selectedTrack: Track | null;
  onSelectTrack: (track: Track) => void;
}

const MusicShowcase: React.FC<MusicShowcaseProps> = ({
  tracks,
  onTracksUpdated,
  selectedTrack,
  onSelectTrack
}) => {
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [uploadTargetTrackId, setUploadTargetTrackId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const unsub = audioEngine.subscribe((isPlaying, trackId) => {
      setPlayingTrackId(isPlaying ? trackId : null);
    });
    return () => unsub();
  }, []);

  const handlePlayToggle = (track: Track) => {
    onSelectTrack(track);
    if (playingTrackId === track.id) {
      audioEngine.pause();
    } else {
      if (track.customAudioUrl) {
        audioEngine.playCustomAudio(track.customAudioUrl, track.id);
      } else {
        audioEngine.playProceduralBeat(track.id, track.bpm);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTargetTrackId) return;

    const url = URL.createObjectURL(file);
    const updated = tracks.map(t => {
      if (t.id === uploadTargetTrackId) {
        return {
          ...t,
          customAudioUrl: url,
          customAudioName: file.name
        };
      }
      return t;
    });

    onTracksUpdated(updated);
    // Auto play uploaded file
    const target = updated.find(t => t.id === uploadTargetTrackId);
    if (target) {
      onSelectTrack(target);
      audioEngine.playCustomAudio(url, target.id);
    }
    setUploadTargetTrackId(null);
  };

  const triggerUploadForTrack = (trackId: string) => {
    setUploadTargetTrackId(trackId);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const categories = ['All', 'High Energy', 'Introspective', 'Boom Bap', 'Melodic'];

  const filteredTracks = tracks.filter(t => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'High Energy') return t.bpm >= 95;
    if (activeFilter === 'Introspective') return t.vibe.includes('Reflective') || t.vibe.includes('Nocturnal') || t.vibe.includes('Truth');
    if (activeFilter === 'Boom Bap') return t.vibe.includes('Boom-Bap') || t.vibe.includes('Battle');
    if (activeFilter === 'Melodic') return t.vibe.includes('Melodic') || t.vibe.includes('Groove');
    return true;
  });

  return (
    <section id="album" className="relative z-10 py-24 md:py-32 px-4 md:px-8 border-t border-white/10 bg-black/40 backdrop-blur-md">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        accept="audio/*" 
        className="hidden" 
      />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#a8fbd3]/10 text-[#a8fbd3] border border-[#a8fbd3]/30 tracking-widest uppercase flex items-center gap-1.5">
                <Disc3 className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                Official Tracklist
              </span>
              <span className="text-xs font-mono text-white/50 tracking-wider">
                10 Master Tracks • LUNATIC
              </span>
            </div>
            
            <h2 className="text-4xl md:text-7xl font-heading font-black text-white tracking-tight uppercase leading-none">
              Sonic <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a8fbd3] via-[#4fb7b3] to-[#637ab9]">Architecture</span>
            </h2>
            <p className="text-gray-300 text-base md:text-lg max-w-2xl mt-4 font-light leading-relaxed">
              Explore the sonic landscape of <strong className="text-white font-medium">LUNATIC</strong>. Click any track to experience live rhythmic beats, analyze lyrical cadence, or upload your master audio stems.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all border ${
                  activeFilter === cat
                    ? 'bg-[#a8fbd3] text-black border-[#a8fbd3] font-bold shadow-lg shadow-[#a8fbd3]/20'
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Tracks Grid / List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Track List (8 cols) */}
          <div className="lg:col-span-8 space-y-3">
            {filteredTracks.map((track) => {
              const isCurrentPlaying = playingTrackId === track.id;
              const isSelected = selectedTrack?.id === track.id;

              return (
                <motion.div
                  key={track.id}
                  layout
                  onClick={() => onSelectTrack(track)}
                  className={`group relative p-4 md:p-5 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md overflow-hidden ${
                    isCurrentPlaying
                      ? 'bg-[#31326f]/70 border-[#a8fbd3] shadow-xl shadow-[#4fb7b3]/20'
                      : isSelected
                        ? 'bg-white/10 border-white/30'
                        : 'bg-black/30 border-white/10 hover:bg-white/5 hover:border-white/20'
                  }`}
                >
                  {/* Active highlight glow bar */}
                  {isCurrentPlaying && (
                    <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#a8fbd3]" />
                  )}

                  <div className="flex items-center justify-between gap-4">
                    {/* Left: Number & Play Button & Title */}
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayToggle(track);
                        }}
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                          isCurrentPlaying
                            ? 'bg-[#a8fbd3] text-black scale-105 shadow-md shadow-[#a8fbd3]/40'
                            : 'bg-white/10 text-white group-hover:bg-[#4fb7b3] group-hover:text-black'
                        }`}
                        title={isCurrentPlaying ? 'Pause Beat' : 'Play Beat Preview'}
                      >
                        {isCurrentPlaying ? (
                          <Pause className="w-5 h-5 fill-black" />
                        ) : (
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        )}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono text-[#a8fbd3] font-bold">
                            {track.number}
                          </span>
                          <h3 className="text-base md:text-xl font-heading font-bold text-white truncate">
                            {track.title}
                          </h3>
                          {track.customAudioName && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              Master Attached
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-gray-300 truncate mt-1">
                          "{track.keyLyrics}"
                        </p>
                      </div>
                    </div>

                    {/* Right: Meta details & Upload button */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right hidden sm:block">
                        <span className="text-xs font-mono font-bold text-[#4fb7b3] block">
                          {track.bpm} BPM
                        </span>
                        <span className="text-[11px] text-white/50 font-mono">
                          {track.duration}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerUploadForTrack(track.id);
                        }}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/20 text-white/70 hover:text-white transition-colors border border-white/10"
                        title="Upload your MP3/WAV master audio file for this track"
                      >
                        <Upload className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Active Track Highlight & Deep Dive (4 cols) */}
          <div className="lg:col-span-4">
            {selectedTrack ? (
              <div className="sticky top-28 bg-[#181938]/90 border border-white/15 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#a8fbd3] uppercase tracking-widest font-bold">
                    Track Spotlight • {selectedTrack.number}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#4fb7b3]/20 text-[#4fb7b3] border border-[#4fb7b3]/30">
                    {selectedTrack.bpm} BPM
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-heading font-black text-white uppercase tracking-tight mb-2">
                  {selectedTrack.title}
                </h3>
                
                <p className="text-xs font-mono text-[#a8fbd3] uppercase tracking-wider mb-6">
                  {selectedTrack.vibe}
                </p>

                {/* Lyrics Highlight Card */}
                <div className="bg-black/50 border border-white/10 rounded-2xl p-5 mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-white/60 mb-2">
                    <Mic2 className="w-3.5 h-3.5 text-[#a8fbd3]" />
                    <span>Lyrical Excerpt</span>
                  </div>
                  <p className="text-sm md:text-base font-mono text-white leading-relaxed italic">
                    "{selectedTrack.keyLyrics}"
                  </p>
                </div>

                <div className="space-y-4 mb-6 text-sm text-gray-300 leading-relaxed font-light">
                  <p>{selectedTrack.description}</p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => handlePlayToggle(selectedTrack)}
                    className="w-full py-4 rounded-xl font-heading font-bold uppercase tracking-wider text-sm transition-all flex items-center justify-center gap-3 bg-[#a8fbd3] text-black hover:bg-white shadow-lg shadow-[#a8fbd3]/20"
                  >
                    {playingTrackId === selectedTrack.id ? (
                      <>
                        <Pause className="w-5 h-5 fill-black" /> Pause Beat
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 fill-black" /> Preview Rhythmic Beat
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => triggerUploadForTrack(selectedTrack.id)}
                    className="w-full py-3 rounded-xl font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/15"
                  >
                    <Upload className="w-4 h-4 text-[#4fb7b3]" />
                    {selectedTrack.customAudioName ? 'Replace Master Audio File' : 'Upload MP3 / WAV Audio File'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 border border-white/10 rounded-3xl bg-black/20 text-center">
                <Music className="w-12 h-12 text-white/30 mx-auto mb-4" />
                <h4 className="font-heading font-bold text-white text-lg mb-2">Select Any Track</h4>
                <p className="text-sm text-white/50">Click a track from the list to preview beat rhythms, review lyrics, and inspect composition details.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

export default MusicShowcase;
