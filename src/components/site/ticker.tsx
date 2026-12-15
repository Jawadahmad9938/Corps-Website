const items = [
  "Soybean Meal",
  "Canola Meal",
  "Rapeseed Meal",
  "Sunflower Meal",
  "Soybean Oil",
  "Canola Oil",
  "Rapeseed Oil",
  "Multan · Pakistan",
  "Est. 1998",
  "Global Procurement",
  "Nationwide Distribution",
];

export function Ticker() {
  const row = [...items, ...items];
  return (
    <div
      className="overflow-hidden border-y"
      style={{
        background: "#1a2512",
        borderColor: "rgba(200,150,30,0.2)",
        paddingBlock: "10px",
      }}
    >
      <div className="flex w-max animate-[ticker_45s_linear_infinite] gap-0">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-3 whitespace-nowrap px-6 font-mono uppercase"
            style={{ fontSize: "11px", letterSpacing: "0.16em", color: "rgba(200,150,30,0.8)" }}
          >
            <span
              className="inline-block w-[5px] h-[5px] rounded-full flex-shrink-0"
              style={{ background: "rgba(200,150,30,0.5)" }}
            />
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[ticker_45s_linear_infinite\\] { animation: none; }
        }
      `}</style>
    </div>
  );
}
