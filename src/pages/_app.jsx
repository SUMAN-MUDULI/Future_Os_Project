// src/pages/_app.jsx
import "../styles/globals.css";
import { ThemeProvider } from "next-themes";

import FloatingNav from "../components/FloatingNav";
import FloatingDock from "../components/FloatingDock";
import AppLauncherPro from "../components/AppLauncherPro";
import Spotlight from "../components/Spotlight";
import AiOrb from "../components/AiOrb";
import AiChat from "../components/AiChat";
import AiButton from "../components/AiButton";

import { useEffect, useState } from "react";
import { WakeWord } from "../ai/voice/WakeWord";
import FloatingWindowsManager from "../components/FloatingWindowsManager";
import FloatingWindow from "../components/FloatingWindow";
import SearchApp from "../apps/SearchApp";

export default function MyApp({ Component, pageProps }) {
  const [isSpotlight, setIsSpotlight] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [openLauncher, setOpenLauncher] = useState(false);

  // Wake word init
  useEffect(() => {
    if (typeof window === "undefined") return;
    WakeWord.init();
    WakeWord.start();
  }, []);
useEffect(() => {
  const handler = (e) => {
    const action = e.detail.action;

    if (action === "open_search") {
      window.dispatchEvent(new Event("future:openSearchWindow"));
    }
    
  };

  window.addEventListener("future:openApp", handler);
  return () => window.removeEventListener("future:openApp", handler);
}, []);
const [searchOpen, setSearchOpen] = useState(false);
const [notesOpen, setNotesOpen] = useState(false);

useEffect(() => {
  const open = () => setSearchOpen(true);
  window.addEventListener("future:openSearchWindow", open);
  return () => window.removeEventListener("future:openSearchWindow", open);
}, []);
  // ORB → open chat
  useEffect(() => {
    const openChat = () => setChatOpen(true);
    window.addEventListener("future:openChat", openChat);
    return () => window.removeEventListener("future:openChat", openChat);
  }, []);

  // Spotlight keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.code === "Space") {
        e.preventDefault();
        setIsSpotlight(true);
      }
      if (e.key === "Escape") {
        setIsSpotlight(false);
        setChatOpen(false);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Dock apps
  const apps = [
    { id: "1", label: "Home", icon: "🏠", href: "/" },
    { id: "2", label: "Apps", icon: "🧩", href: "/#apps" },
    {
      id: "3",
      label: "Search",
      icon: "🔍",
      onClick: () =>
        window.dispatchEvent(
          new KeyboardEvent("keydown", { ctrlKey: true, code: "Space" })
        ),
    },
    { id: "4", label: "Contact", icon: "📨", href: "/contact" },
    { id: "5", label: "Settings", icon: "⚙️", href: "/settings" }
  ];

  return (
    <ThemeProvider attribute="class" defaultTheme="system">
      <FloatingWindowsManager/>
      <FloatingNav />

      <Component {...pageProps} />

      <FloatingDock
        apps={[
          apps[0],
          { id: "launcher", label: "Launcher", icon: "🧭" },
          apps[2],
          apps[3],
          apps[4],
        ]}
        onOpenLauncher={() => setOpenLauncher(true)}
      />
{searchOpen && (
  <FloatingWindow onClose={() => setSearchOpen(false)}>
    <SearchApp />
  </FloatingWindow>
)}

      <AppLauncherPro
        open={openLauncher}
        onClose={() => setOpenLauncher(false)}
        apps={apps}
      />

      <Spotlight
        items={apps}
        isOpen={isSpotlight}
        onClose={() => setIsSpotlight(false)}
      />

      {/* Chat */}
      <AiButton onOpen={() => setChatOpen(true)} />
      <AiChat open={chatOpen} onClose={() => setChatOpen(false)} />

      <AiOrb />
    </ThemeProvider>
  );
}
