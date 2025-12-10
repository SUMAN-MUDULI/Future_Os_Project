import React from "react";

export default function MusicIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Music">
      <title>Music</title>
      <path d="M9 18V7l9-3v11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="7.5" cy="18.5" r="1.5" fill="currentColor"/>
      <circle cx="17" cy="16.5" r="1.3" fill="currentColor"/>
    </svg>
  );
}
