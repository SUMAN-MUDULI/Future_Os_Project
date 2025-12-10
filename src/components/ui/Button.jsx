export default function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`
        glass px-6 py-3 rounded-2xl theme-transition
        shadow-soft active:scale-95
        hover:bg-white/20 dark:hover:bg-white/10
        text-main font-medium
        ${className}
      `}
    >
      {children}
    </button>
  );
}
