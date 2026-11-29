import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import TradingViewTicker from "./TradingViewTicker";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export const handlePayment = () => {
  if (!window.Razorpay) {
    window.alert("Payment service is unavailable. Please contact us on WhatsApp.");
    return;
  }
  const options = {
    key: "rzp_live_t1d4vbX5rc4oOI",
    amount: 19900,
    currency: "INR",
    name: "Trading Strategy",
    description: "Educational trading webinar",
    handler: (response) => window.alert(`Payment successful. Payment ID: ${response.razorpay_payment_id}`),
    theme: { color: "#d6ad60" },
  };
  new window.Razorpay(options).open();
};

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className="site-header">
      <div className="header-container">
        <a className="logo" href="#home" onClick={closeMenu}>
          <img src="/tradingLogo.jpg" alt="Trading Strategy logo" />
          <span>TRADING <b>STRATEGY</b></span>
        </a>
        <button className="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#learn" onClick={closeMenu}>What You'll Learn</a>
          <a href="#strategies" onClick={closeMenu}>Strategies</a>
          <a href="#tools" onClick={closeMenu}>Trading Tools</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
        </nav>
        <div className="header-actions">
          <a className="social-icon" href="https://www.instagram.com/trading_strategy/" target="_blank" rel="noreferrer" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} /></a>
          <a className="social-icon" href="https://wa.me/919487932043?text=Hello%20Trading%20Strategy" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FontAwesomeIcon icon={faWhatsapp} /></a>
          <button className="gold-button gold-button-small" onClick={handlePayment}>Book a Session <span>↗</span></button>
        </div>
      </div>
    </header>
    <TradingViewTicker />
  </>;
}
export default Header;
