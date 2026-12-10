const WORDS = ["CREATIVE", "TECHNOLOGY", "CULTURE", "COMMUNITY", "IDEAS", "FUTURE"];

export default function Marquee() {
  const row = [...WORDS, ...WORDS, ...WORDS, ...WORDS];

  return (
    <div className="relative overflow-hidden border-y border-volt/20 bg-volt py-3.5 text-ink">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {row.map((word, i) => (
              <span
                key={`${half}-${word}-${i}`}
                className="flex items-center gap-5 px-5 font-display text-xs font-black tracking-[0.25em]"
              >
                {word}
                <span className="text-[9px]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
