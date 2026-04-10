export default function Footer() {
  return (
    <footer className="bg-ink pt-32 pb-12 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-cormorant italic font-thin text-[64px] md:text-[80px] text-rust mb-2">
            सोल्केमी
          </h2>
          <div className="font-mono text-sage text-[11px] uppercase tracking-[0.2em] mb-16">
            SOLCHEMI · SHAHPUR JAT · NEW DELHI
          </div>
        </div>

        <div className="w-full h-[1px] bg-rust/20 mb-8 border-b border-rust/10"></div>

        <div className="flex flex-col md:flex-row justify-between items-center text-center gap-6 mb-16">
          <span className="font-mono text-cream/40 text-[11px] uppercase tracking-widest">
            © 2025 Solchemi
          </span>
          <a href="#" className="font-mono text-cream/40 text-[11px] uppercase tracking-widest hover:text-cream transition-colors" data-hover>
            Instagram
          </a>
          <a href="#reserve" className="font-mono text-cream/40 text-[11px] uppercase tracking-widest hover:text-cream transition-colors" data-hover>
            Reserve
          </a>
          <span className="font-mono text-cream/40 text-[11px] uppercase tracking-widest">
            Built with care
          </span>
        </div>

        <div className="text-center font-mono text-sage/60 text-[10px] tracking-widest uppercase">
          Women-owned · LGBTQ+ friendly · Open Mon–Sat
        </div>
      </div>
    </footer>
  );
}
