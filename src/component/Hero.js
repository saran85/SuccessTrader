import React from "react";
import AnimatedCandlestick from "./AnimatedCandlestick";

function Hero() {
  return <>
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> MARKET KNOWLEDGE. METHODICAL EXECUTION.</div>
          <h1>Read the market.<br /><span>Trade with purpose.</span></h1>
          <p className="hero-lead">Build a stronger trading foundation through price action, market structure and disciplined risk management.</p>
          <div className="hero-buttons">
            <a className="gold-button" href="#learn">Explore the learning path <span>↗</span></a>
            <a className="text-button" href="#strategies">Discover strategies <span>→</span></a>
          </div>
          <div className="hero-proof"><div className="proof-line" /><span>EDUCATION FIRST</span><span className="proof-separator">•</span><span>RISK AWARENESS</span><span className="proof-separator">•</span><span>PROCESS OVER PROMISES</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="visual-label label-top"><span className="status-pulse" /> MARKET STRUCTURE</div>
          <div className="floating-chip chip-top">NIFTY 50 <b>Chart study</b></div>
          <div className="chart-stage"><AnimatedCandlestick /></div>
          <div className="floating-chip chip-bottom"><span className="chip-bars">▂ ▄ ▆ ▇</span> PRICE ACTION <b>Learn by observing</b></div>
        </div>
      </div>
      <div className="hero-bottom-note"><span>01 / LEARN THE PROCESS</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
  </>;
}
export default Hero;
