import React from "react";

export default function StudioIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Studio">
      <title>Studio</title>
      <path d="M12 3a7.5 7.5 0 1 0 0 15c.9 0 1.7-.1 2.4-.4.9-.4 1.6-1.2 1.6-2.3 0-1.4-1.1-2.1-2.2-2.5-.7-.3-1.8-.6-1.8-1.8 0-1.1.9-2 2-2 1 0 1.8.7 2.2 1.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7.8" cy="9" r="0.9" fill="currentColor"/>
      <circle cx="10.5" cy="7" r="0.7" fill="currentColor"/>
      <circle cx="15.5" cy="9.8" r="0.8" fill="currentColor"/>
    </svg>
  );
}
