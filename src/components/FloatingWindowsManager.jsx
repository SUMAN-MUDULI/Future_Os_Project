// src/components/FloatingWindowsManager.jsx
import { useEffect, useState, useCallback } from "react";
import FloatingWindow from "./FloatingWindow";

// dynamic import small apps (you can add more)
import CameraApp from "../apps/CameraApp";
import StudioApp from "../apps/StudioApp";
import BrowserApp from "../apps/BrowserApp";
import CameraPro from "../apps/CameraPro";
import GalleryApp from "../apps/GalleryApp";
import MusicApp from "../apps/MusicApp";
import SearchApp from "../apps/SearchApp";

import NotesApp from "../apps/NotesApp";
import SettingsApp from "../apps/SettingsApp";
import { AlignJustify } from "lucide-react";


// future: import StudioApp, NotesApp, etc.

const APP_REGISTRY = {
  open_camera: { id: "camera", title: "Camera", component: CameraApp, width: 720, height: 420 ,},
  camera_pro : { id: "cameraPro", title: "Camera Pro", component: CameraPro, width: 420, height: 320 },
  open_studio: { id: "studio", title: "Studio", component: StudioApp, width: 700, height: 520 },
  open_browser: { id: "browser", title: "Browser", component: BrowserApp, width: 840, height: 620 },
  open_gallery: { id: "gallery", title: "Gallery", component: GalleryApp, width: 760, height: 540 },
  open_music: { id: "music", title: "Music", component: MusicApp, width: 520, height: 420 },
  open_spotlight: { id: "search", title: "Search", component: SearchApp, width: 640, height: 360 },
  open_notes: { id: "notes", title: "Notes", component: NotesApp, width:600, height: 600 },
  open_settings: { id: "settings", title: "Settings", component: SettingsApp, width: 720, height: 520 },
};

export default function FloatingWindowsManager() {
  const [windows, setWindows] = useState([]); // { id, title, Component, x,y,w,h, z }

  // bring to front helper
  const bringToFront = useCallback((id) => {
    setWindows((prev) => {
      const maxZ = prev.reduce((m, w) => Math.max(m, w.z || 0), 0);
      return prev.map((w) => (w.id === id ? { ...w, z: maxZ + 1 } : w));
    });
  }, []);

  // open or focus window
  const openApp = useCallback((action, payload = {}) => {
    const meta = APP_REGISTRY[action];
    if (!meta) return;

    setWindows((prev) => {
      // if exists, just bring to front
      const exists = prev.find((p) => p.appId === meta.id);
      if (exists) {
        return prev.map((w) => (w.appId === meta.id ? { ...w, z: Math.max(...prev.map(p=>p.z||0)) + 1 } : w));
      }

      const z = (prev.reduce((m, w) => Math.max(m, w.z || 0), 0) || 0) + 1;
      const w = {
        id: `${meta.id}-${Date.now()}`,
        appId: meta.id,
        title: meta.title,
        Component: meta.component,
        x: 80 + (prev.length * 20) % 200,
        y: 80 + (prev.length * 14) % 120,
        w: meta.width || 520,
        h: meta.height || 380,
        z,
        payload,
      };
      return [...prev, w];
    });
  }, []);

  useEffect(() => {
    const handler = (e) => {
      const { action, payload } = e.detail || {};
      openApp(action, payload);
    };
    window.addEventListener("future:openApp", handler);
    return () => window.removeEventListener("future:openApp", handler);
  }, [openApp]);

  const closeWindow = (id) => setWindows((prev) => prev.filter((w) => w.id !== id));

  const updateWindow = (id, patch) =>
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));

  return (
    <>
      {windows.map((w) => (
     <FloatingWindow
  key={w.id}
  id={w.id}
  title={w.title}
  x={w.x}
  y={w.y}
  width={w.w}
  height={w.h}
  zIndex={w.z}
  onBringToFront={() => bringToFront(w.id)}
  onClose={() => closeWindow(w.id)}
>
  <w.Component />
</FloatingWindow>

      ))}
    </>
  );
}
