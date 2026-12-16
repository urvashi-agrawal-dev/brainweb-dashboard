"use client";

import { useState } from "react";
import { Icon } from "./Icons";

type Props = {
  /** YouTube video ID, e.g. the part after "?v=". */
  youtubeId: string;
  title?: string;
};

/**
 * Click-to-load YouTube embed. Nothing from YouTube loads (no iframe, no
 * thumbnail request, no cookies) until the visitor presses play, and the
 * video never autoplays on page load. Uses the privacy-enhanced domain.
 */
export function ProductVideo({ youtubeId, title = "BrainWeb product demo" }: Props) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <div className="video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <button type="button" className="video-frame video-facade" onClick={() => setActive(true)}>
      <span className="video-play"><Icon name="play" size={22} /></span>
      <span className="video-label">Watch the demo</span>
      <span className="video-note">Plays from YouTube when you press play</span>
      <span className="sr-only">: {title}</span>
    </button>
  );
}
