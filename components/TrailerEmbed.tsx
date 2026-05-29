"use client";

import { useState } from "react";
import Image from "next/image";
import { extractYouTubeVideoId } from "@/lib/validateTrailer";

interface TrailerEmbedProps {
  trailerUrl: string | null | undefined;
}

export default function TrailerEmbed({ trailerUrl }: TrailerEmbedProps) {
  const [playing, setPlaying] = useState(false);

  if (!trailerUrl) {
    return (
      <div className="flex items-center justify-center w-full aspect-video bg-gray-800 rounded-lg text-gray-400 text-lg">
        Trailer unavailable
      </div>
    );
  }

  const videoId = extractYouTubeVideoId(trailerUrl);

  if (!videoId) {
    return (
      <div className="flex items-center justify-center w-full aspect-video bg-gray-800 rounded-lg text-gray-400 text-lg">
        Trailer unavailable
      </div>
    );
  }

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;

  if (playing) {
    return (
      <div className="w-full aspect-video rounded-lg overflow-hidden">
        <iframe
          className="w-full h-full"
          src={embedUrl}
          title="YouTube video player"
          sandbox="allow-scripts allow-same-origin allow-presentation"
          referrerPolicy="no-referrer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-video rounded-lg overflow-hidden cursor-pointer group"
      onClick={() => setPlaying(true)}
      role="button"
      tabIndex={0}
      aria-label="Play trailer"
      onKeyDown={(e) => e.key === "Enter" && setPlaying(true)}
    >
      <Image
        src={thumbnailUrl}
        alt="Trailer thumbnail"
        fill
        className="object-cover"
        loading="lazy"
        unoptimized
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
          <svg
            className="w-10 h-10 text-white ml-1"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 text-white text-sm font-medium opacity-80">
        Click to play trailer
      </div>
    </div>
  );
}
