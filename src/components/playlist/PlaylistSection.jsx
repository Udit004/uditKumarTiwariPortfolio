import React from "react";
import { getYouTubePlaylist } from "@/lib/youtubePlaylist";
import PlaylistClient from "./PlaylistClient";

// Revalidate this Server Component at most once per hour (ISR)
export const revalidate = 3600;

const PlaylistSection = async () => {
  const playlist = await getYouTubePlaylist();

  return (
    <section
      id="playlist"
      className="section-perf relative text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 60% 55% at 50% 35%, rgba(126,34,206,0.22) 0%, transparent 65%),
          radial-gradient(ellipse 40% 45% at 80% 70%, rgba(56,189,248,0.12) 0%, transparent 60%),
          #05020d
        `,
      }}
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <PlaylistClient playlist={playlist} />
      </div>
    </section>
  );
};

export default PlaylistSection;
