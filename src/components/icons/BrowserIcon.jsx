import React from "react";

export default function BrowserIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Browser">
      <title>Browser</title>
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M3 8h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="7" cy="6" r="0.6" fill="currentColor"/>
      <circle cx="9.2" cy="6" r="0.6" fill="currentColor"/>
    </svg>
  );
}
