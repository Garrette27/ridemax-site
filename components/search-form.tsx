type SearchFormProps = {
  defaultValue?: string;
  compact?: boolean;
  className?: string;
  placeholder?: string;
};

export function SearchForm({
  defaultValue,
  compact = false,
  className = "",
  placeholder = "Search...",
}: SearchFormProps) {
  return (
    <form
      action="/search"
      className={`relative flex items-center rounded-full bg-white/30 ${compact ? "w-[9.5rem]" : "w-full max-w-xl"} ${className}`.trim()}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-3 h-4 w-4 text-white/80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className={`w-full rounded-full bg-transparent text-white placeholder:text-white/75 outline-none ${compact ? "py-2 pl-9 pr-3 text-xs" : "py-3 pl-10 pr-4 text-sm"}`}
      />
    </form>
  );
}
