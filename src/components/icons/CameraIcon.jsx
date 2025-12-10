import React from "react";

export default function CameraIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Camera">
      <title>Camera</title>
      <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.2" fill="none"/>
      <path d="M8 6l1.5-2h5L16 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12.5" r="3.2" fill="currentColor" />
    </svg>
  );
}
