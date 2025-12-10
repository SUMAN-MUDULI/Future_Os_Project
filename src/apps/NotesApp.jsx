// src/apps/NotesApp.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Plus,
  Trash2,
  Save,
  Download,
  Upload,
  Star,
  Search,
  X,
} from "lucide-react";

const STORAGE_KEY = "futureos:notes:v1";

function uid() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}

/** Very small markdown-lite renderer (safe-ish; only simple replacements) */
function renderMarkdown(text = "") {
  // escape < >
  const esc = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  let html = esc
    // headings
    .replace(/^###### (.*$)/gim, "<h6>$1</h6>")
    .replace(/^##### (.*$)/gim, "<h5>$1</h5>")
    .replace(/^#### (.*$)/gim, "<h4>$1</h4>")
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    // bold & italic
    .replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/gim, "<em>$1</em>")
    // inline code
    .replace(/`([^`]+)`/gim, "<code>$1</code>")
    // links
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/gim,
      `<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>`
    )
    // line breaks -> paragraphs
    .replace(/\n{2,}/gim, "</p><p>")
    .replace(/\n/gim, "<br />");

  // wrap with p if not starting with block
  if (!html.trim().startsWith("<h") && !html.trim().startsWith("<p")) {
    html = `<p>${html}</p>`;
  } else {
    html = `<div>${html}</div>`;
  }

  return html;
}

export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const fileRef = useRef(null);

  // load notes
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setNotes(parsed);
        if (parsed.length) setActiveId(parsed[0].id);
      } else {
        // starter note
        const n = [
          {
            id: uid(),
            title: "Welcome to Future Notes",
            body: "Type something here — use **bold**, *italic*, # headings, and [links](https://example.com).",
            tags: ["welcome"],
            pinned: true,
            updated: Date.now(),
          },
        ];
        setNotes(n);
        setActiveId(n[0].id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(n));
      }
    } catch (e) {
      console.warn("Notes load failed", e);
    }
  }, []);

  // auto-save on notes change (debounced-ish)
  useEffect(() => {
    if (!unsaved) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        setUnsaved(false);
        setLastSaved(new Date());
      } catch (e) {
        console.warn("Save failed", e);
      }
    }, 650); // short debounce
    return () => clearTimeout(t);
  }, [notes, unsaved]);

  const active = useMemo(
    () => notes.find((n) => n.id === activeId) || null,
    [notes, activeId]
  );

  // note operations
  const createNote = (from = {}) => {
    const n = {
      id: uid(),
      title: from.title || "Untitled",
      body: from.body || "",
      tags: from.tags || [],
      pinned: !!from.pinned,
      updated: Date.now(),
    };
    setNotes((s) => [n, ...s]);
    setActiveId(n.id);
    setUnsaved(true);
  };

  const updateNote = (id, patch) => {
    setNotes((s) => {
      const out = s.map((n) =>
        n.id === id ? { ...n, ...patch, updated: Date.now() } : n
      );
      return out;
    });
    setUnsaved(true);
  };

  const deleteNote = (id) => {
    const ix = notes.findIndex((n) => n.id === id);
    const next = notes.filter((n) => n.id !== id);
    setNotes(next);
    if (id === activeId) {
      const nextActive =
        next[ix] || next[ix - 1] || (next[0] && next[0].id) || null;
      setActiveId(nextActive);
    }
    setUnsaved(true);
  };

  const togglePin = (id) => {
    updateNote(id, { pinned: !notes.find((n) => n.id === id)?.pinned });
  };

  // search + tag filter + pinned first sort
  const visibleNotes = useMemo(() => {
    let out = notes.slice();
    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter((n) =>
        (n.title + " " + n.body + " " + (n.tags || []).join(" "))
          .toLowerCase()
          .includes(q)
      );
    }
    if (tagFilter) {
      out = out.filter((n) => (n.tags || []).includes(tagFilter));
    }
    out.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return b.updated - a.updated;
    });
    return out;
  }, [notes, query, tagFilter]);

  // tags list
  const tags = useMemo(() => {
    const t = new Set();
    notes.forEach((n) => (n.tags || []).forEach((tg) => t.add(tg)));
    return Array.from(t).sort();
  }, [notes]);

  // import / export
  const exportNotes = () => {
    const data = JSON.stringify(notes, null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([data], { type: "application/json" })
    );
    a.download = `futureos-notes-${Date.now()}.json`;
    a.click();
  };

  const importNotes = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed)) {
          // merge: new notes on top, dedupe by id
          const existingIds = new Set(notes.map((n) => n.id));
          const merged = [
            ...parsed.filter((n) => !existingIds.has(n.id)),
            ...notes,
          ];
          setNotes(merged);
          setUnsaved(true);
        } else {
          alert("Invalid notes file.");
        }
      } catch (err) {
        alert("Import failed: invalid JSON");
      }
    };
    reader.readAsText(f);
    e.target.value = "";
  };

  // quick share (copy body)
  const copyBody = async (id) => {
    const n = notes.find((x) => x.id === id);
    if (!n) return;
    try {
      await navigator.clipboard.writeText(n.body || n.title || "");
      alert("Copied to clipboard");
    } catch {
      alert("Copy failed");
    }
  };

  // keyboard shortcuts: new note (Cmd/Ctrl+N), toggle preview (Cmd/Ctrl+P)
  useEffect(() => {
    const h = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "n") {
        e.preventDefault();
        createNote();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setShowPreview((s) => !s);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [notes]);

  // small UI helpers
  const showSavedText = lastSaved
    ? `Saved ${lastSaved.toLocaleTimeString()}`
    : unsaved
    ? "Saving..."
    : "All saved";

  return (
    <div
      className="w-full h-full p-3 sm:p-4 md:p-6 
       bg-gradient-to-b from-white to-gray-50 
       dark:from-black dark:to-[#07070a]"
    >
      {/* Responsive Grid */}
      <div
        className="
        max-w-6xl mx-auto 
        grid 
        grid-cols-1 
        md:grid-cols-3 
        gap-4 
        h-[calc(100vh-140px)]
        md:h-[calc(100vh-120px)]
      "
      >
        {/* LEFT: notes list */}
        {/* LEFT: Notes List */}
        <motion.div
          layout
          className="
    col-span-1 
    bg-white/5 dark:bg-black/40 glass 
    p-2 rounded-2xl border border-white/10 
    overflow-hidden
    flex flex-col
    min-h-[260px]
    md:min-h-0
  "
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="flex-1 flex items-center gap-2">
              <div className="flex items-center gap-2 bg-white/6 rounded-xl p-2 flex-1">
                <Search size={16} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search notes..."
                  className="bg-transparent outline-none w-full text-sm"
                />
              </div>
            </div>

            <button
              onClick={() => createNote({ title: "New note" })}
              className="p-2 rounded-xl bg-purple-600 text-white"
            >
              <Plus size={16} />
            </button>
          </div>

          <div className="flex gap-2 items-center text-xs mb-3">
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setTagFilter("")}
                className={`px-2 py-1 rounded ${
                  !tagFilter ? "bg-white/10" : "bg-white/4"
                }`}
              >
                All
              </button>
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTagFilter((cur) => (cur === t ? "" : t))}
                  className={`px-2 py-1 rounded ${
                    tagFilter === t ? "bg-purple-600 text-white" : "bg-white/4"
                  }`}
                >
                  #{t}
                </button>
              ))}
            </div>
            <div className="ml-auto text-xs text-main/60 px-2">
              {visibleNotes.length} notes
            </div>
          </div>

          <div className="overflow-auto h-[calc(100%-120px)] space-y-2 pr-2">
            <AnimatePresence>
              {visibleNotes.map((n) => (
                <motion.div
                  key={n.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className={`p-3 rounded-xl cursor-pointer border ${
                    n.id === activeId
                      ? "border-purple-500 bg-purple-50/10"
                      : "border-white/6 bg-transparent"
                  }`}
                  onClick={() => setActiveId(n.id)}
                >
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-semibold text-sm truncate">
                          {n.title || "Untitled"}
                        </div>
                        {n.pinned && (
                          <Star size={14} className="text-yellow-400" />
                        )}
                      </div>
                      <div
                        className="text-xs text-main/60 mt-1 line-clamp-2"
                        dangerouslySetInnerHTML={{
                          __html: (n.body || "")
                            .slice(0, 180)
                            .replace(/\n/g, "<br/>"),
                        }}
                      />
                    </div>

                    <div className="flex flex-col gap-2 items-end">
                      <div className="text-[11px] text-main/50">
                        {new Date(n.updated).toLocaleDateString()}
                      </div>
                      <div className="flex gap-1">
                        <button
                          title="Pin"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePin(n.id);
                          }}
                          className="p-1 rounded hover:bg-white/6"
                        >
                          <Star size={14} />
                        </button>
                        <button
                          title="Delete"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm("Delete note?")) deleteNote(n.id);
                          }}
                          className="p-1 rounded hover:bg-white/6"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* export / import / saved indicator */}
          <div className="mt-3 pt-3 border-t border-white/6 flex items-center gap-2">
            <div className="text-xs text-main/60 flex items-center gap-2">
              <Save size={14} /> <span>{showSavedText}</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={exportNotes}
                className="p-2 rounded hover:bg-white/6"
              >
                <Download size={16} />
              </button>
              <button
                onClick={() => fileRef.current.click()}
                className="p-2 rounded hover:bg-white/6"
              >
                <Upload size={16} />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={importNotes}
                className="hidden"
              />
            </div>
          </div>
        </motion.div>

        {/* CENTER: editor */}
        <motion.div
          layout
          className="col-span-2 flex flex-col bg-white/5 dark:bg-black/45 glass p-4 rounded-2xl border border-white/10"
        >
          {!active ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <FileText size={44} className="mx-auto mb-4" />
                <div className="text-lg font-semibold">No note selected</div>
                <div className="mt-2 text-sm text-main/60">
                  Create a new note or import notes.
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-3 mb-4">
                <input
                  value={active.title}
                  onChange={(e) =>
                    updateNote(active.id, { title: e.target.value })
                  }
                  placeholder="Title"
                  className="flex-1 text-lg font-semibold bg-transparent outline-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyBody(active.id)}
                    className="p-2 rounded hover:bg-white/6"
                    title="Copy"
                  >
                    Copy
                  </button>
                  <button
                    onClick={() => setShowPreview((s) => !s)}
                    className="p-2 rounded hover:bg-white/6"
                    title="Toggle preview"
                  >
                    {showPreview ? "Edit" : "Preview"}
                  </button>
                </div>
              </div>

              <div className="flex-1 min-h-0 overflow-hidden">
                <AnimatePresence initial={false}>
                  {!showPreview ? (
                    <motion.div
                      key="edit"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full"
                    >
                      <textarea
                        value={active.body}
                        onChange={(e) =>
                          updateNote(active.id, { body: e.target.value })
                        }
                        className="w-full h-full bg-transparent outline-none resize-none p-2 text-sm leading-6"
                        placeholder="Write your note... (support basic markdown)"
                      />
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          placeholder="Add tags (comma separated)"
                          className="input-style flex-1"
                          value={(active.tags || []).join(",")}
                          onChange={(e) => {
                            const list = e.target.value
                              .split(",")
                              .map((x) => x.trim())
                              .filter(Boolean);
                            updateNote(active.id, { tags: list });
                          }}
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full overflow-auto p-2 prose max-w-none"
                    >
                      <div
                        dangerouslySetInnerHTML={{
                          __html: renderMarkdown(active.body),
                        }}
                      />
                      <div className="mt-4 text-sm text-main/60">
                        Tags:{" "}
                        {(active.tags || []).map((t) => (
                          <span key={t} className="mr-2">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="text-xs text-main/60">
                  Last updated: {new Date(active.updated).toLocaleString()}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => togglePin(active.id)}
                    className={`px-3 py-1 rounded ${
                      active.pinned ? "bg-yellow-400/20" : "hover:bg-white/6"
                    }`}
                  >
                    <Star size={14} />
                  </button>
                  <button
                    onClick={() => deleteNote(active.id)}
                    className="px-3 py-1 rounded hover:bg-red-600/10"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
