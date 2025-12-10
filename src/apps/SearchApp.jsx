// src/apps/SearchApp.jsx
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Search, Clock, X } from "lucide-react";

export default function SearchApp() {
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState([]);
  const inputRef = useRef(null);

  const STORAGE_KEY = "futureos:searchHistory";

  // Load recent searches
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setRecent(JSON.parse(raw));
    setTimeout(() => inputRef.current?.focus(), 200);
  }, []);

  // Save recent searches
  const saveRecent = (text) => {
    const updated = [text, ...recent.filter((r) => r !== text)].slice(0, 8);
    setRecent(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  // Perform Google search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    saveRecent(query);

    const url = "https://www.google.com/search?q=" + encodeURIComponent(query);
    window.open(url, "_blank"); // new tab
  };

  const deleteRecent = (item) => {
    const updated = recent.filter((r) => r !== item);
    setRecent(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="w-full h-full p-6 flex flex-col gap-6">
      
      {/* Title */}
      <h1 className="text-3xl font-semibold text-main mb-2">Search</h1>

      {/* Search Box */}
      <form onSubmit={handleSearch}>
        <div className="
          flex items-center gap-3 px-5 py-4
          bg-white/10 dark:bg-white/5 backdrop-blur-xl
          rounded-2xl border border-white/20 shadow-lg
        ">
          <Search size={22} className="text-purple-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search on Google..."
            className="
              w-full bg-transparent outline-none text-main
              placeholder:text-gray-400 dark:placeholder:text-gray-600
            "
          />
        </div>
      </form>

      {/* Recent Searches */}
      {recent.length > 0 && (
        <div className="mt-3">
          <h3 className="text-lg font-medium text-main mb-3 flex items-center gap-2">
            <Clock size={18} />
            Recent Searches
          </h3>

          <div className="space-y-2">
            {recent.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="
                  flex items-center justify-between px-4 py-3
                  rounded-xl bg-white/6 dark:bg-white/5
                  border border-white/10 backdrop-blur-md
                  cursor-pointer hover:bg-white/10 transition
                "
              >
                <span 
                  onClick={() => {
                    setQuery(item);
                    const url = "https://www.google.com/search?q=" + encodeURIComponent(item);
                    window.open(url, "_blank");
                  }}
                  className="text-main"
                >
                  {item}
                </span>

                <button
                  onClick={() => deleteRecent(item)}
                  className="text-main/60 hover:text-main"
                >
                  <X size={20} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
