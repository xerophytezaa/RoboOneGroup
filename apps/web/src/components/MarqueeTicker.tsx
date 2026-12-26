export function MarqueeTicker() {
  const items = [
    "ROBO CUP INDONESIA 2027",
    "INDONESIA ROBOTIK GAMES",
    "DEPOK ROBOTIK CHAMPIONSHIP",
    "NASIONAL ROBOTIK COMPETITION",
  ];

  const renderGroup = (keyPrefix: string) =>
    items.map((item, idx) => (
      <span
        key={`${keyPrefix}-${idx}`}
        className="inline-flex items-center gap-6 px-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-carbon"
      >
        <span>{item}</span>
        <span className="inline-block h-2 w-2 rotate-45 bg-carbon" />
      </span>
    ));

  return (
    <div className="relative overflow-hidden border-y-2 border-carbon bg-signal py-3.5">
      <div className="animate-marquee">
        <div className="flex shrink-0 items-center">{renderGroup("a")}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {renderGroup("b")}
        </div>
      </div>
    </div>
  );
}
