/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Sparkles, FileAudio, Disc3, Quote } from 'lucide-react';
import { Track } from '../types';
import { audioEngine } from '../services/audioEngine';

interface AudioPlayerProps {
  tracks: Track[];
  currentTrackId: string | null;
  onSelectTrack: (track: Track) => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ tracks, currentTrackId, onSelectTrack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(currentTrackId);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [visualBars, setVisualBars] = useState<number[]>([15, 30, 45, 60, 40, 25, 50, 70, 45, 30, 60, 40, 20, 35, 55, 30]);

  const activeTrack = tracks.find(t => t.id === activeTrackId) || tracks[0];

  useEffect(() => {
    const unsubscribe = audioEngine.subscribe((playing, trackId, prog) => {
      setIsPlaying(playing);
      setActiveTrackId(trackId);
      setProgress(prog);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        const data = audioEngine.getVisualizerData();
        setVisualBars(data.map(v => Math.max(12, Math.min(95, (v / 255) * 100))));
      }, 80);
      return () => clearInterval(interval);
    } else {
      setVisualBars([10, 15, 20, 25, 15, 12, 18, 22, 16, 12, 20, 15, 10, 14, 18, 12]);
    }
  }, [isPlaying]);

  const togglePlay = () => {
    if (!activeTrack) return;
    if (isPlaying) {
      audioEngine.pause();
    } else {
      if (activeTrack.customAudioUrl) {
        audioEngine.playCustomAudio(activeTrack.customAudioUrl, activeTrack.id);
      } else {
        audioEngine.playProceduralBeat(activeTrack.id, activeTrack.bpm);
      }
    }
  };

  const handleNext = () => {
    const currentIndex = tracks.findIndex(t => t.id === activeTrack?.id);
    const nextIndex = (currentIndex + 1) % tracks.length;
    const nextTrack = tracks[nextIndex];
    onSelectTrack(nextTrack);
    if (nextTrack.customAudioUrl) {
      audioEngine.playCustomAudio(nextTrack.customAudioUrl, nextTrack.id);
    } else {
      audioEngine.playProceduralBeat(nextTrack.id, nextTrack.bpm);
    }
  };

  const handlePrev = () => {
    const currentIndex = tracks.findIndex(t => t.id === activeTrack?.id);
    const prevIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    const prevTrack = tracks[prevIndex];
    onSelectTrack(prevTrack);
    if (prevTrack.customAudioUrl) {
      audioEngine.playCustomAudio(prevTrack.customAudioUrl, prevTrack.id);
    } else {
      audioEngine.playProceduralBeat(prevTrack.id, prevTrack.bpm);
    }
  };

  const handleVolumeToggle = () => {
    if (isMuted) {
      audioEngine.setVolume(volume);
      setIsMuted(false);
    } else {
      audioEngine.setVolume(0);
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    audioEngine.setVolume(val);
  };

  return (
    <>
      {/* Floating Bottom Music Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#161730]/95 border-t border-white/10 backdrop-blur-xl px-4 py-3 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Track Info */}
          <div className="flex items-center gap-4 w-full md:w-1/3 min-w-0">
            <div className="relative w-12 h-12 rounded-xl bg-gradient-to-tr from-[#31326f] to-[#4fb7b3] flex items-center justify-center shrink-0 border border-white/20 shadow-lg shadow-[#4fb7b3]/20 overflow-hidden">
              <Disc3 className={`w-6 h-6 text-white ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
              {isPlaying && (
                <div className="absolute inset-0 bg-[#a8fbd3]/20 animate-pulse" />
              )}
            </div>
            
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#a8fbd3] font-bold">
                  {activeTrack.number}
                </span>
                <h4 className="text-sm md:text-base font-bold font-heading text-white truncate">
                  {activeTrack.title}
                </h4>
              </div>
              <p className="text-xs text-white/60 truncate flex items-center gap-1.5 mt-0.5">
                <span>{activeTrack.vibe}</span>
                <span>•</span>
                <span className="text-[#4fb7b3] font-mono">{activeTrack.bpm} BPM</span>
                {activeTrack.customAudioName && (
                  <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded text-[10px]">Master Uploaded</span>
                )}
              </p>
            </div>

            <button
              onClick={() => setShowLyrics(!showLyrics)}
              className={`p-2 rounded-lg text-xs font-mono border transition-colors flex items-center gap-1 ${
                showLyrics ? 'bg-[#a8fbd3] text-black border-[#a8fbd3]' : 'bg-white/5 text-white/80 border-white/10 hover:text-white'
              }`}
              title="Toggle Lyrics Preview"
            >
              <Quote className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lyrics</span>
            </button>
          </div>

          {/* Controls & Waveform */}
          <div className="flex flex-col items-center w-full md:w-1/3 gap-1.5">
            <div className="flex items-center gap-4">
              <button 
                onClick={handlePrev}
                className="text-white/60 hover:text-white transition-colors p-1.5 hover:scale-110 active:scale-95"
                title="Previous Track"
              >
                <SkipBack className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-[#a8fbd3] text-black flex items-center justify-center font-bold hover:scale-105 active:scale-95 transition-all shadow-md shadow-[#a8fbd3]/30"
                title={isPlaying ? 'Pause' : 'Play Beat Preview'}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
              </button>

              <button 
                onClick={handleNext}
                className="text-white/60 hover:text-white transition-colors p-1.5 hover:scale-110 active:scale-95"
                title="Next Track"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            {/* Visualizer Waveform Bar */}
            <div className="flex items-center justify-center gap-1 w-full max-w-xs h-6">
              {visualBars.map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-[#4fb7b3] to-[#a8fbd3] rounded-full transition-all duration-75"
                  style={{ height: `${h}%`, opacity: isPlaying ? 0.9 : 0.3 }}
                />
              ))}
            </div>
          </div>

          {/* Volume & Details */}
          <div className="hidden md:flex items-center justify-end gap-4 w-1/3">
            <div className="flex items-center gap-2">
              <button 
                onClick={handleVolumeToggle}
                className="text-white/60 hover:text-white transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#a8fbd3]"
              />
            </div>
            
            <a
              href="#booking"
              className="bg-white/10 hover:bg-white hover:text-black text-white text-xs font-bold font-mono px-3.5 py-1.5 rounded-lg border border-white/20 transition-all uppercase tracking-wider"
            >
              Book Raw B
            </a>
          </div>

        </div>

        {/* Progress scrub bar */}
        <div className="w-full bg-white/10 h-1 mt-2 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-[#4fb7b3] via-[#a8fbd3] to-white h-full transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Lyrics Drawer Modal */}
      <AnimatePresence>
        {showLyrics && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 right-4 md:right-8 z-50 w-[92vw] max-w-md bg-[#191a38]/95 border border-[#a8fbd3]/30 rounded-2xl p-6 backdrop-blur-2xl shadow-2xl shadow-black/80"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-mono text-[#a8fbd3] uppercase tracking-widest">
                  Key Lyrics • {activeTrack.number}
                </span>
                <h3 className="font-heading text-lg font-bold text-white mt-0.5">
                  {activeTrack.title}
                </h3>
              </div>
              <button
                onClick={() => setShowLyrics(false)}
                className="text-white/50 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/10 mb-4">
              <p className="text-sm md:text-base text-[#a8fbd3] font-mono leading-relaxed italic">
                "{activeTrack.keyLyrics}"
              </p>
            </div>

            <p className="text-xs text-white/70 leading-relaxed">
              {activeTrack.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AudioPlayer;
