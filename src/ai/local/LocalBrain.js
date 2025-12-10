export const LocalBrain = {
  handle(text) {
    const msg = text.toLowerCase();

    // Local time/date
    if (msg.includes("time")) {
      return `The time is ${new Date().toLocaleTimeString()}`;
    }

    if (msg.includes("date")) {
      return `Today's date is ${new Date().toLocaleDateString()}`;
    }

    if (msg.includes("day")) {
      return `Today is ${new Date().toLocaleDateString("en-US", {
        weekday: "long",
      })}`;
    }

    // Open pages
    if (msg.includes("open settings")) {
      if (typeof window !== "undefined") window.location.href = "/settings";
      return "Opening settings.";
    }

    if (msg.includes("open contact")) {
      if (typeof window !== "undefined") window.location.href = "/contact";
      return "Opening contact page.";
    }

    if (msg.includes("home")) {
      if (typeof window !== "undefined") window.location.href = "/";
      return "Going home.";
    }

    // Theme
    if (msg.includes("dark mode")) return "Switching to dark mode.";
    if (msg.includes("light mode")) return "Switching to light mode.";

    return null; // important: NOT a promise, NOT undefined
  },
};

export default LocalBrain;
