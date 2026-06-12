import { Link } from "react-router-dom"; // For internal routing
import "./footer.css";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div>
            <h3 className="footer-title">Nova Sweets & More</h3>
            <p className="footer-description">
              Where sweet meets perfection. Handcrafted cakes, desserts and coffee in Lipjan, Kosovo.
            </p>
          </div>
          
          <div className="footer-section">
            <h4 className="section-title">Visit us</h4>
            <p className="section-text">Lipjan, Kosovo</p>
            <p className="section-text">Mon – Sun · 09:00 – 22:00</p>
            <a href="tel:+38348300846" className="section-link">
              +383 48 300 846
            </a>
          </div>
          
          <div className="footer-section">
            <h4 className="section-title">Explore</h4>
            <ul className="section-list">
              <li>
                <Link to="/" className="section-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="section-link">
                  Menu
                </Link>
              </li>
              <li>
                <a 
                  href="https://instagram.com/nova.sweets.more" 
                  target="_blank" 
                  rel="noreferrer"
                  className="section-link"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-container">
            <span>© {currentYear} Nova Sweets & More</span>
            <span className="bottom-tagline">sweet · meets · perfection</span>
          </div>
        </div>
      </div>
    </footer>
  );
}