// src/ai/local/LocalInfo.js

export const LocalInfo = {
  time() {
    return `The time is ${new Date().toLocaleTimeString()}`;
  },
  date() {
    return `Today is ${new Date().toLocaleDateString()}`;
  },
  day() {
    return `Today is ${new Date().toLocaleDateString("en-IN", {
      weekday: "long"
    })}`;
  },
};
