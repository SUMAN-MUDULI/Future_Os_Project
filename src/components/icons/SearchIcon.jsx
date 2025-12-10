import React from "react";

export default function SearchIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Search">
      <title>Search</title>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}
