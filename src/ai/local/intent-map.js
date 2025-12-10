// intent-map.js — AI ke commands yahan define hote hain

export const INTENTS = [
  {
    intent: "open_app",
    keywords: ["open", "launch", "start"],
    targets: [
      { words: ["settings", "setting"], app: "settings" },
      { words: ["camera"], app: "camera" },
      { words: ["notes", "note"], app: "notes" },
      { words: ["browser", "internet", "chrome"], app: "browser" },
      { words: ["studio"], app: "studio" },
      { words: ["files", "file"], app: "files" },
    ],
  },

  {
    intent: "close_all",
    keywords: ["close all", "close everything", "band karo"],
  },

  {
    intent: "theme_dark",
    keywords: ["dark mode", "night mode", "dark theme"],
  },

  {
    intent: "theme_light",
    keywords: ["light mode", "white mode"],
  },

  {
    intent: "open_launcher",
    keywords: ["launcher", "menu", "home screen"],
  },

  {
    intent: "go_home",
    keywords: ["go home", "home page", "return home"],
  },

  {
    intent: "ask_info",
    keywords: [
      "date",
      "time",
      "weather",
      "who",
      "what",
      "when",
      "calculate",
      "kya",
      "kaise",
    ],
  },
];
