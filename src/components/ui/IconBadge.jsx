export default function IconBadge({ icon }) {
  return (
    <div
      className="
        w-14 h-14 rounded-2xl flex items-center justify-center
        glass shadow-soft theme-transition
        text-accent text-3xl
      "
    >
      {icon}
    </div>
  );
}
