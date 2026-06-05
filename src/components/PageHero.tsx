type PageHeroProps = {
  title: string;
  subtitle?: string;
  image: string;
  eyebrow?: string;
};

/** Consistent banner used at the top of every inner page. */
const PageHero = ({ title, subtitle, image, eyebrow = "VubaTech" }: PageHeroProps) => {
  return (
    <section className="relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[400px]">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {/* darkening layers for legibility */}
      <div className="absolute inset-0 bg-ink/70" />
      <div className="absolute inset-0 bg-gradient-to-br from-ink/90 via-brand-deep/75 to-brand-deep/55" />
      <div className="pointer-events-none absolute inset-0 bg-brand-radial opacity-70" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />

      <div className="relative z-10 mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-5 text-center">
        <span className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {eyebrow}
        </span>
        <h1 className="animate-fade-up mt-5 text-[32px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-[52px] lg:text-[64px]">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-fade-up mt-3 max-w-2xl text-sm text-white/80 sm:text-base" style={{ animationDelay: "120ms" }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
