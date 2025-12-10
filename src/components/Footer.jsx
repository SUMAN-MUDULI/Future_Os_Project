

export default function Footer() {
  return (
    <footer
      className="
        w-full mt-20 py-10
        stays automatically adaptive border-t var(--glass-border) backdrop-blur-xl
      "
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-4">

        {/* BRAND */}
        <h2 className="text-xl font-semibold text-main drop-shadow">
          Future<span className="text-purple-300">OS</span>
        </h2>

        {/* LINE */}
        <div className="w-full h-px bg-white/20 my-4"></div>

        {/* TEXT */}
        <p className="text-soft text-sm text-center leading-relaxed">
          © {new Date().getFullYear()} FutureOS — All Rights Reserved.
        </p>

        <p className="text-faint text-xs">
          Designed with ❤️ by You.
        </p>

      </div>
    </footer>
  );
}
