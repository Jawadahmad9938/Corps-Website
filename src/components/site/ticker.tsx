const items = [
  "Oilseed Meals",
  "Vegetable Oils",
  "Poultry Feed Industry",
  "Edible Oil Refineries",
  "Established 1998",
  "Multan, Pakistan",
  "Global Oilseed Procurement",
  "Nationwide Trading Network",
  "Sheikh Khalil & Sons",
];

export function Ticker() {
  const row = [...items, ...items];
  return (
    <div
      className="overflow-hidden border-y py-3.5"
      style={{
        background: "#18382C",
        borderColor: "rgba(193,155,80,0.25)",
      }}
    >
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-0">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-3 whitespace-nowrap px-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[rgba(168,196,180,0.75)]"
          >
            <span className="size-1 rounded-full bg-[#C19B50]" />
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
