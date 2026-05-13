import React from "react";

function Footer() {
  const socialLinks = [
    { name: "GitHub", icon: "🐙", url: "#" },
    { name: "LinkedIn", icon: "💼", url: "#" },
    { name: "Twitter", icon: "🐦", url: "#" },
    { name: "Email", icon: "📧", url: "mailto:alemukelemework@example.com" }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="social-links">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
            >
              <span className="social-icon">{link.icon}</span>
            </a>
          ))}
        </div>
        
        <div className="footer-info">
          <p>
            © 2026 Alemu Kelemework. Made with <span className="footer-heart">❤️</span> using React
          </p>
          <p className="footer-subtext">
            Third Year Computer Science Student at Mizan Tepi University
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;