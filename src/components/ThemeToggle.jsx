import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";

const icons = {
  light: "☀️",
  dark: "🌙",
  system: "💻",
};

export default function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      className="
        fixed bottom-8 left-8 z-50
        glass px-4 py-3 rounded-2xl text-white shadow-soft
      "
    >
      {icons[theme]}
    </motion.button>
  );
}
