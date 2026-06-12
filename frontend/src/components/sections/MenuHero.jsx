import "./menuHero.css";

export default function MenuHero() {
  return (
    <section className="menu-hero">
      <div className="menu-hero-container">
        <span className="menu-badge">The menu</span>
        <h1 className="menu-title">
          Baked fresh, <em className="menu-accent">daily</em>.
        </h1>
        <p className="menu-description">
          From signature cakes to little coffee-time treats. Custom orders welcome — just give us a call.
        </p>
      </div>
    </section>
  );
}