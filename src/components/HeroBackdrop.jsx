// Decorative animated background for the hero; the motion lives in styles/hero-backdrop.css.
export default function HeroBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <span className="hero-aurora hero-aurora-1" />
      <span className="hero-aurora hero-aurora-2" />
      <span className="hero-aurora hero-aurora-3" />
      <span className="hero-dots" />
      <span className="hero-dots hero-dots-shimmer" />
    </div>
  );
}
