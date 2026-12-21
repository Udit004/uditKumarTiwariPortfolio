"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ExternalLink,
  Disc3,
} from "lucide-react";

const PlaylistClient = ({ playlist }) => {
  const tracks = playlist?.tracks || [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  if (tracks.length === 0) {
    return null;
  }

  const activeTrack = tracks[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const handleSelectTrack = (idx) => {
    if (idx === selectedIndex) {
      setIsPlaying((prev) => !prev);
    } else {
      setSelectedIndex(idx);
      setIsPlaying(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Hidden audio-only YouTube player (no video shown) */}
      {isPlaying && activeTrack && (
        <iframe
          key={activeTrack.videoId}
          src={`https://www.youtube.com/embed/${activeTrack.videoId}?autoplay=1&rel=0`}
          title={activeTrack.title}
          allow="autoplay; encrypted-media"
          className="sr-only w-px h-px opacity-0 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Compact iOS / macOS Apple Music Glass Mini-Player */}
      <div className="ios-glass-card rounded-3xl p-3 sm:p-4">
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Album Art */}
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shrink-0 border border-white/20 shadow-lg">
            <Image
              src={activeTrack.thumbnail}
              alt={activeTrack.title}
              fill
              sizes="56px"
              className={`object-cover transition-transform duration-700 ${
                isPlaying ? "scale-105" : ""
              }`}
            />
            {isPlaying && (
              <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-black/60 animate-pulse" />
            )}
          </div>

          {/* Track Title & Artist */}
          <div className="min-w-0 flex-1">
            <p className="text-sm sm:text-base font-semibold text-white truncate">
              {activeTrack.title}
            </p>
            <p className="text-xs text-gray-400 truncate">
              {activeTrack.artist}
            </p>
          </div>

          {/* Glass Playback Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous track"
              className="ios-glass-btn w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-gray-200 hover:text-white cursor-pointer"
            >
              <SkipBack size={14} />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="ios-glass-btn-primary w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white cursor-pointer"
            >
              {isPlaying ? (
                <Pause size={15} className="fill-white" />
              ) : (
                <Play size={15} className="fill-white ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next track"
              className="ios-glass-btn w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-gray-200 hover:text-white cursor-pointer"
            >
              <SkipForward size={14} />
            </button>

            <a
              href={activeTrack.ytMusicLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open in YouTube Music"
              title="Open in YouTube Music"
              className="ios-glass-btn w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-pink-300 hover:text-white"
            >
              <Disc3 size={15} />
            </a>
          </div>
        </div>

        {/* Compact Cover-Art Strip */}
        {tracks.length > 1 && (
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-0.5">
            {tracks.slice(0, 10).map((track, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(idx)}
                  title={`${track.title} — ${track.artist}`}
                  aria-label={`Play ${track.title}`}
                  className={`relative w-9 h-9 rounded-xl overflow-hidden shrink-0 transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "border-purple-400 ring-2 ring-purple-400/40 scale-105"
                      : "border-white/15 opacity-65 hover:opacity-100 hover:scale-105"
                  }`}
                >
                  <Image
                    src={track.thumbnail}
                    alt={track.title}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </button>
              );
            })}
            <a
              href={playlist.ytMusicPlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View full playlist"
              title="View full playlist"
              className="ios-glass-btn w-9 h-9 rounded-xl shrink-0 flex items-center justify-center text-gray-300 hover:text-white ml-auto"
            >
              <ExternalLink size={13} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaylistClient;
