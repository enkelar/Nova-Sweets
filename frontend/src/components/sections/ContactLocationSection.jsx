import "./contactLocationSection.css";

export default function ContactLocationSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-details">
          <span className="contact-badge">Contact & Location</span>

          <div className="contact-list">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <p className="contact-label">Address</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=ADEM+JASHARI+24,+Lipjan,+Kosovo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  ADEM JASHARI, 24, Lipjan, Kosovo
                </a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <p className="contact-label">Phone</p>
                <a href="tel:+383 48 300 846" className="contact-link">
                  +383 44 123 456
                </a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">𝐈𝐆</span>
              <div>
                <p className="contact-label">Instagram</p>
                <a
                  href="https://www.instagram.com/nova.sweets.more/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  nova.sweets.more
                </a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">𝒇</span>
              <div>
                <p className="contact-label">Facebook</p>
                <a
                  href="https://www.facebook.com/profile.php?id=61582733645115"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  Nova Sweets & More
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-map">
          <iframe
  title="Nova Sweets and More SHPK location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d279.4364625984779!2d21.12205308396812!3d42.521154126675164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1354825f24da064f%3A0x2771a0bb92a84a04!2sSheshi%20Adem%20Jashari%2C%20Lipjan%2014000!5e0!3m2!1sen!2s!4v1780411597277!5m2!1sen!2s"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
/>
        </div>
      </div>
    </section>
  );
}
