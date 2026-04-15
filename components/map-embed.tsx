type MapEmbedProps = {
  query: string;
  className?: string;
};

export function MapEmbed({ query, className = "" }: MapEmbedProps) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;

  return (
    <div className={`overflow-hidden border border-black/10 bg-white ${className}`.trim()}>
      <iframe
        title="Ridemax location map"
        src={src}
        className="h-[22rem] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
