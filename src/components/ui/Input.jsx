export default function Input(props) {
  return (
    <input
      {...props}
      className={`
        w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md
        border border-white/30
        text-main placeholder:text-faint
        focus:ring-2 focus:ring-accent outline-none
        theme-transition
      `}
    />
  );
}
