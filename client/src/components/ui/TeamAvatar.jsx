export default function TeamAvatar({ name, color = '#10b981', size = 'md' }) {
  const sizes = { sm: 'h-9 w-9 text-sm', md: 'h-12 w-12 text-base', lg: 'h-16 w-16 text-xl' };
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl font-bold text-white shadow-inner ring-2 ring-white/30 ${sizes[size]}`}
      style={{ backgroundColor: color }}
    >
      {name?.[0]?.toUpperCase() || '?'}
    </span>
  );
}
