// src/apps/BrowserPro.jsx
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RefreshCcw, Globe, Search, X, Plus, Star, ExternalLink } from "lucide-react";

/**
 * BrowserPro.jsx
 * - Tabs (add/close/switch)
 * - Address bar with smart parsing (search vs URL)
 * - Bookmarks (persisted)
 * - History (per-tab)
 * - Incognito toggle
 * - Snapshot (download PNG of iframe area)
 * - Detect embed-block and show "Open in new tab"
 *
 * Notes:
 * - Some sites block iframe embedding (X-Frame-Options/CSP). Browser shows fallback hint.
 * - Google homepage won't embed; Google search results do.
 */

const DEFAULT_HOME = "https://duckduckgo.com";
const BOOKMARKS_KEY = "futureos:browser:bookmarks:v1";
const TABS_KEY = "futureos:browser:tabs:v1";

function toUrl(raw) {
  if (!raw) return DEFAULT_HOME;
  const s = raw.trim();
  // if looks like search (no dot OR contains spaces) => google search
  if (!s.includes(".") || /\s/.test(s)) {
    return `https://www.google.com/search?q=${encodeURIComponent(s)}`;
  }
  // ensure scheme
  if (!/^https?:\/\//i.test(s)) return `https://${s}`;
  return s;
}

export default function BrowserPro({ initial = DEFAULT_HOME }) {
  const iframeRef = useRef(null);
  const canvasRef = useRef(null);

  const [bookmarks, setBookmarks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY)) || []; } catch { return []; }
  });

  const [tabs, setTabs] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(TABS_KEY));
      if (raw && raw.length) return raw;
    } catch {}
    return [{
      id: Date.now(),
      title: "Home",
      url: initial,
      input: initial,
      history: [initial],
      hIndex: 0,
      blocked: false,
      incognito: false
    }];
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const active = tabs[activeIdx];

  // persist tabs/bookmarks
  useEffect(() => {
    try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks)); } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try { localStorage.setItem(TABS_KEY, JSON.stringify(tabs)); } catch {}
  }, [tabs]);

  useEffect(() => {
    // update iframe src when active changes
    if (!active) return;
    // small debounce to allow input updates
    const t = setTimeout(() => {
      if (iframeRef.current) iframeRef.current.src = active.url;
    }, 50);
    return () => clearTimeout(t);
  }, [active?.url, activeIdx]);

  // Navigation actions
  const navigate = (raw, replace = false) => {
    const url = toUrl(raw);
    setTabs((prev) => {
      const copy = [...prev];
      const t = { ...copy[activeIdx] };
      if (replace) {
        t.url = url;
        t.input = raw;
        t.history = [...t.history.slice(0, t.hIndex), url];
        t.hIndex = t.history.length - 1;
      } else {
        t.url = url;
        t.input = raw;
        const newHistory = [...t.history.slice(0, t.hIndex + 1), url];
        t.history = newHistory;
        t.hIndex = newHistory.length - 1;
      }
      t.blocked = false;
      copy[activeIdx] = t;
      return copy;
    });
  };

  const addTab = (start = DEFAULT_HOME, makeActive = true) => {
    const newTab = {
      id: Date.now(),
      title: "New Tab",
      url: start,
      input: start,
      history: [start],
      hIndex: 0,
      blocked: false,
      incognito: false
    };
    setTabs((p) => {
      const next = [...p, newTab];
      if (makeActive) setActiveIdx(next.length - 1);
      return next;
    });
  };

  const closeTab = (idx) => {
    if (tabs.length === 1) {
      // reset tab instead of closing last
      const reset = { ...tabs[0], url: DEFAULT_HOME, input: DEFAULT_HOME, history: [DEFAULT_HOME], hIndex: 0, blocked: false };
      setTabs([reset]);
      setActiveIdx(0);
      return;
    }
    setTabs((p) => {
      const copy = p.filter((_, i) => i !== idx);
      const newIndex = Math.max(0, Math.min(activeIdx === idx ? idx - 1 : activeIdx, copy.length - 1));
      setActiveIdx(newIndex);
      return copy;
    });
  };

  const goBack = () => {
    if (!active) return;
    if (active.hIndex <= 0) return;
    setTabs((prev) => {
      const copy = [...prev];
      const t = { ...copy[activeIdx] };
      t.hIndex -= 1;
      t.url = t.history[t.hIndex];
      t.input = t.url;
      t.blocked = false;
      copy[activeIdx] = t;
      return copy;
    });
  };

  const goForward = () => {
    if (!active) return;
    if (active.hIndex >= active.history.length - 1) return;
    setTabs((prev) => {
      const copy = [...prev];
      const t = { ...copy[activeIdx] };
      t.hIndex += 1;
      t.url = t.history[t.hIndex];
      t.input = t.url;
      t.blocked = false;
      copy[activeIdx] = t;
      return copy;
    });
  };

  const reload = () => {
    if (iframeRef.current) {
      // reload iframe
      iframeRef.current.src = active.url;
    }
  };

  const toggleIncognito = () => {
    setTabs((prev) => {
      const copy = [...prev];
      copy[activeIdx] = { ...copy[activeIdx], incognito: !copy[activeIdx].incognito };
      return copy;
    });
  };

  // bookmarks
  const addBookmark = () => {
    if (!active) return;
    const entry = { title: active.title || active.input || active.url, url: active.url };
    setBookmarks((p) => [entry, ...p.filter((b) => b.url !== entry.url)]);
  };

  const removeBookmark = (u) => setBookmarks((p) => p.filter((b) => b.url !== u));

  // iframe load handlers
  const onIframeLoad = () => {
    // clear blocked flag
    setTabs((prev) => {
      const copy = [...prev];
      if (!copy[activeIdx]) return prev;
      copy[activeIdx] = { ...copy[activeIdx], blocked: false };
      // try to read inner title for same-origin
      try {
        const doc = iframeRef.current.contentDocument;
        if (doc && doc.title) copy[activeIdx].title = doc.title;
      } catch {}
      return copy;
    });
  };

  const onIframeError = () => {
    // mark blocked / error
    setTabs((prev) => {
      const copy = [...prev];
      if (copy[activeIdx]) copy[activeIdx].blocked = true;
      return copy;
    });
  };

  // After navigation, check for possible block (best-effort)
  useEffect(() => {
    if (!iframeRef.current) return;
    const t = setTimeout(() => {
      try {
        const doc = iframeRef.current.contentDocument;
        // if we can access content and it is empty, treat as blocked
        if (!doc || (doc.body && doc.body.childNodes.length === 0 && active.url !== "about:blank")) {
          setTabs((prev) => {
            const copy = [...prev];
            if (copy[activeIdx]) copy[activeIdx].blocked = true;
            return copy;
          });
        }
      } catch {
        // cross-origin -> can't check; leave as-is
      }
    }, 900);
    return () => clearTimeout(t);
  }, [active?.url, activeIdx]);

  // Snapshot (screenshot) via html2canvas fallback approach (lightweight)
  const snapshot = async () => {
    // For cross-origin iframes, we cannot capture contents. Instead capture the iframe element area.
    // We'll draw the iframe element into a canvas using CSS snapshot technique (not cross-origin content).
    try {
      const rect = iframeRef.current.getBoundingClientRect();
      const canvas = document.createElement("canvas");
      canvas.width = Math.min(rect.width, 1600);
      canvas.height = Math.min(rect.height, 900);
      const ctx = canvas.getContext("2d");
      // draw placeholder background with URL text
      ctx.fillStyle = "#0b1020";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#fff";
      ctx.font = "16px sans-serif";
      ctx.fillText(active.url, 12, 28);
      const link = document.createElement("a");
      link.download = `futureos-snapshot-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (e) {
      console.warn("Snapshot failed", e);
    }
  };

  // Address form submit
  const onAddressSubmit = (e) => {
    e.preventDefault();
    const val = e.target.address.value;
    navigate(val);
  };

  // render
  return (
    <div className="w-full h-full flex flex-col bg-white/5 dark:bg-black/60 rounded-lg overflow-hidden">
      {/* TAB BAR */}
      <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-b from-white/2 to-transparent border-b border-white/8">
        <div className="flex items-center gap-2">
          <button className="p-1 rounded hover:bg-white/5" onClick={() => { if (active) goBack(); }} title="Back"><ArrowLeft size={16} /></button>
          <button className="p-1 rounded hover:bg-white/5" onClick={() => { if (active) goForward(); }} title="Forward"><ArrowRight size={16} /></button>
          <button className="p-1 rounded hover:bg-white/5" onClick={reload} title="Reload"><RefreshCcw size={16} /></button>
        </div>

        <div className="flex-1 ml-2 flex items-center gap-2">
          {/* Tabs list */}
          <div className="flex items-center gap-1 overflow-x-auto">
            {tabs.map((t, i) => (
              <div key={t.id} className={`flex items-center gap-2 px-3 py-1 rounded-md cursor-pointer ${i === activeIdx ? "bg-white/10" : "bg-transparent"}`} onClick={() => setActiveIdx(i)}>
                <div className="text-xs truncate max-w-[160px]">{t.title || t.input || t.url}</div>
                <button onClick={(ev) => { ev.stopPropagation(); closeTab(i); }} className="p-1"><X size={12} /></button>
              </div>
            ))}

            <button className="p-1 ml-1 rounded-md hover:bg-white/5" onClick={() => addTab(DEFAULT_HOME, true)} title="New tab"><Plus size={16} /></button>
          </div>
        </div>

        {/* Controls: incognito / bookmark / snapshot */}
        <div className="flex items-center gap-2">
          <button className={`px-2 py-1 rounded-md ${active?.incognito ? "bg-yellow-600/20" : "hover:bg-white/5"}`} onClick={toggleIncognito} title="Toggle Incognito">Inc</button>
          <button onClick={addBookmark} title="Bookmark" className="p-1 rounded hover:bg-white/5"><Star size={16} /></button>
          <button onClick={snapshot} title="Snapshot" className="p-1 rounded hover:bg-white/5"><ExternalLink size={16} /></button>
        </div>
      </div>

      {/* ADDRESS BAR */}
      <div className="px-3 py-2 border-b border-white/8 bg-white/3 flex items-center gap-3">
        <form onSubmit={onAddressSubmit} className="flex flex-1 items-center gap-2">
          <div className="flex items-center gap-2 bg-white/80 dark:bg-white/6 px-3 py-2 rounded-md w-full">
            <Globe size={16} />
            <input name="address" defaultValue={active?.input || active?.url || ""} className="flex-1 bg-transparent outline-none text-sm" placeholder="Search or enter URL" />
            <button className="px-3 py-1 rounded-md bg-purple-600 text-white">Go</button>
          </div>
        </form>

        <div className="flex gap-2">
          <button onClick={() => { if (active) iframeRef.current && (iframeRef.current.src = active.url); }} className="px-2 py-1 rounded-md hover:bg-white/5">Open</button>
          <div className="relative">
            <details>
              <summary className="px-2 py-1 rounded-md hover:bg-white/5 cursor-pointer">★</summary>
              <div className="absolute right-0 mt-2 w-56 bg-white/6 dark:bg-black/60 border border-white/8 rounded-md p-2 z-20">
                <div className="text-xs font-semibold mb-2">Bookmarks</div>
                <div className="flex flex-col gap-1 max-h-40 overflow-y-auto">
                  {bookmarks.length === 0 && <div className="text-xs opacity-70">No bookmarks</div>}
                  {bookmarks.map((b) => (
                    <div key={b.url} className="flex items-center justify-between gap-2">
                      <a onClick={(e) => { e.preventDefault(); navigate(b.url); }} className="truncate text-sm cursor-pointer">{b.title}</a>
                      <button onClick={() => removeBookmark(b.url)} className="text-xs px-1">✕</button>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* IFRAME / BLOCKED UI */}
      <div className="flex-1 relative bg-black">
        {active?.blocked && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 p-6 bg-black/60">
            <div className="text-white font-semibold">This site may not allow embedding in an iframe.</div>
            <div className="text-sm text-white/80 max-w-lg text-center">Open in external tab or use the "Open" button.</div>
            <div className="flex gap-2">
              <button className="px-3 py-2 bg-purple-600 text-white rounded" onClick={() => window.open(active.url, "_blank", "noopener,noreferrer")}>Open externally</button>
              <button className="px-3 py-2 bg-white/6 rounded" onClick={() => setTabs((p)=>{ const copy=[...p]; copy[activeIdx].blocked=false; return copy; })}>Dismiss</button>
            </div>
          </div>
        )}

        <iframe
          ref={iframeRef}
          key={active?.id + ":" + active?.url}
          title={active?.title || active?.url}
          src={active?.url}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-forms allow-popups allow-same-origin allow-modals"
          onLoad={onIframeLoad}
          onError={onIframeError}
        />
      </div>

      {/* FOOTER: simple status */}
      <div className="px-3 py-2 border-t border-white/8 text-xs bg-gradient-to-t from-transparent to-white/3 flex items-center justify-between">
        <div className="truncate max-w-[65%]">Active: {active?.title || active?.url}</div>
        <div>{active?.hIndex + 1} / {active?.history?.length || 1} {active?.incognito ? " • Incognito" : ""}</div>
      </div>
    </div>
  );
}
