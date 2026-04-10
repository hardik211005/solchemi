export default function MarqueeBar({ text }: { text: string }) {
  return (
    <div className="w-full overflow-hidden whitespace-nowrap bg-mist py-4 border-y border-clay/20 flex relative">
      <div className="flex animate-[marquee_20s_linear_infinite] shrink-0 font-mono text-rust text-[12px] uppercase tracking-[0.2em]">
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
      </div>
      {/* Duplicate for seamless loop */}
      <div aria-hidden className="flex animate-[marquee_20s_linear_infinite] shrink-0 font-mono text-rust text-[12px] uppercase tracking-[0.2em] absolute left-full top-4">
        <span className="mx-4">{text}</span>
        <span className="mx-4">{text}</span>
      </div>
    </div>
  );
}
