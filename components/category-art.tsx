type CategoryArtProps = {
  kind:
    | "tire"
    | "rim"
    | "accessory"
    | "trail"
    | "suspension"
    | "brake"
    | "air";
  className?: string;
};

export function CategoryArt({ kind, className = "" }: CategoryArtProps) {
  const baseClassName = `h-20 w-20 text-stone-100 ${className}`.trim();

  if (kind === "tire") {
    return (
      <svg className={baseClassName} viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="10" />
        <circle cx="60" cy="60" r="20" stroke="currentColor" strokeWidth="6" />
        <path d="M42 25 48 95M60 18v84M78 25 72 95" stroke="currentColor" strokeWidth="4" />
      </svg>
    );
  }

  if (kind === "rim") {
    return (
      <svg className={baseClassName} viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="8" />
        <circle cx="60" cy="60" r="10" fill="currentColor" />
        <path
          d="M60 28v22M60 70v22M28 60h22M70 60h22M38 38l16 16M66 66l16 16M82 38 66 54M54 66 38 82"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (kind === "accessory") {
    return (
      <svg className={baseClassName} viewBox="0 0 120 120" fill="none">
        <rect x="22" y="32" width="76" height="52" rx="10" stroke="currentColor" strokeWidth="8" />
        <path d="M42 32v-8a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v8" stroke="currentColor" strokeWidth="8" />
        <path d="M60 48v20M50 58h20" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "trail") {
    return (
      <svg className={baseClassName} viewBox="0 0 120 120" fill="none">
        <path d="M16 84 42 42l18 24 14-16 30 34H16Z" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
        <path d="M16 92c16-8 30-12 42-12 20 0 34 6 46 16" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "suspension") {
    return (
      <svg className={baseClassName} viewBox="0 0 120 120" fill="none">
        <path d="m46 20 28 80" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
        <path d="M34 32h22M40 48h22M46 64h22M52 80h22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <path d="M30 16h20M70 96h20" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "brake") {
    return (
      <svg className={baseClassName} viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="8" />
        <circle cx="60" cy="60" r="10" fill="currentColor" />
        <path d="M82 34h12a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H82" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className={baseClassName} viewBox="0 0 120 120" fill="none">
      <path d="M36 84V42a10 10 0 0 1 10-10h18a10 10 0 0 1 10 10v42" stroke="currentColor" strokeWidth="8" />
      <path d="M74 50h14a8 8 0 0 1 8 8v26H74" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <path d="M46 24c8 4 16 4 24 0" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}
