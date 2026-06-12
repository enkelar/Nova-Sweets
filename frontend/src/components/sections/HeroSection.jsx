import { Link } from "react-router-dom";
import heroCake from "../../assets/hero-cake.jpg";
import "./heroSection.css";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-badge">
            <span className="badge-line" />
            Lipjan, Kosovo
          </span>
          <h1 className="hero-title">
            Where <em className="hero-accent">sweet</em>
            <br />
            meets perfection.
          </h1>
          <p className="hero-description">
            Cakes, desserts and good coffee — baked fresh every day with love and quiet obsession over detail.
          </p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn-primary">
              View the menu
            </Link>
            <a href="#contact" className="btn-secondary">
              Order now
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt className="stat-number">12+</dt>
              <dd className="stat-label">Signature cakes</dd>
            </div>
            <div>
              <dt className="stat-number">100%</dt>
              <dd className="stat-label">Fresh daily</dd>
            </div>
            <div>
              <dt className="stat-number">5★</dt>
              <dd className="stat-label">Local favourite</dd>
            </div>
          </dl>
        </div>
        <div className="hero-image-container">
          <div className="image-bg" aria-hidden />
          <div className="image-wrapper">
            <img
              src={heroCake}
              alt="Layered cream and pistachio cake decorated with berries and edible flowers"
              className="hero-image"
            />
          </div>
          <div className="image-badge">
            <span className="logo-icon-small">n</span>
            <div>
              <p className="brand-name">Nova Sweets & More</p>
              <p className="brand-handle">@nova.sweets.more</p>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-tags">
        <div className="tags-container">
          <span>Birthday cakes</span>
          <span aria-hidden>•</span>
          <span>Custom orders</span>
          <span aria-hidden>•</span>
          <span>Coffee desserts</span>
          <span aria-hidden>•</span>
          <span>Pickup & delivery</span>
        </div>
      </div>
    </section>
  );
}