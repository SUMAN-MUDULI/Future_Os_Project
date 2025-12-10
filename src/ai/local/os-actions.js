// os-actions.js — Real OS Control Layer
import router from "next/router";

export const OSActions = {
  openApp(app) {
    console.log("OPEN APP:", app);

    // Page routes
    if (app === "settings") return router.push("/settings");
    if (app === "browser") return router.push("/browser");
    if (app === "files") return router.push("/files");

    // Floating windows/events
    window.dispatchEvent(
      new CustomEvent("future:openWindow", { detail: { app } })
    );
  },

  closeAll() {
    window.dispatchEvent(new CustomEvent("future:closeAll"));
  },

  themeDark() {
    document.documentElement.classList.add("dark");
    localStorage.setItem("future-theme", "dark");
  },

  themeLight() {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("future-theme", "light");
  },

  openLauncher() {
    window.dispatchEvent(new CustomEvent("future:openLauncher"));
  },

  goHome() {
    router.push("/");
  },

  askInfo(query) {
    window.dispatchEvent(
      new CustomEvent("future:askAI", { detail: { query } })
    );
  },
};
