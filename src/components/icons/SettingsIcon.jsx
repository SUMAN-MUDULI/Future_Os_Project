import React from "react";

export default function SettingsIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Settings">
      <title>Settings</title>
      <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7z" fill="currentColor"/>
      <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a1 1 0 0 1-1.4 1.4l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5v.2a1 1 0 0 1-2 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1A1 1 0 0 1 6 17.9l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3.9a1 1 0 0 1 0-2h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8L5.1 7.1A1 1 0 0 1 6.5 5.7l.1.1a1.6 1.6 0 0 0 1.8.3h.1A1.6 1.6 0 0 0 10 5.3V5a1 1 0 0 1 2 0v.3c.1.6.5 1.2 1 1.5.6.3 1.2.2 1.8-.3l.1-.1A1 1 0 0 1 17 6.5l-.1.1a1.6 1.6 0 0 0 .3 1.8 1.6 1.6 0 0 0 1.5 1h.2a1 1 0 0 1 0 2h-.2c-.7 0-1.2.6-1.5 1z" stroke="currentColor" strokeWidth="1.0" fill="none"/>
    </svg>
  );
}
