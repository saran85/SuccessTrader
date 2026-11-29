import React, { useMemo, useState } from "react";
import { handlePayment } from "./Header";

const topics = [
  { n: "01", title: "Price Action", text: "Understand candle behaviour, swing highs and lows, breakouts, retests and the story behind price movement.", tag: "MARKET READING", icon: "◫" },
  { n: "02", title: "Support & Resistance", text: "Study key reaction zones, levels, market context and how to avoid treating every line as a trading signal.", tag: "KEY LEVELS", icon: "⌁" },
  { n: "03", title: "Market Structure", text: "Explore trend direction, structure shifts, liquidity concepts, order blocks and fair value gaps.", tag: "STRUCTURE", icon: "⌗" },
  { n: "04", title: "Indicators & Confirmation", text: "Learn how tools such as VWAP, moving averages and MACD can support a plan instead of replacing it.", tag: "CONFLUENCE", icon: "◉" },
];
const strategies = [
  { title: "Trend + Pullback", detail: "Start with the higher-timeframe direction, wait for a pullback into a meaningful area, then look for lower-timeframe confirmation.", steps: ["Define the broader trend", "Mark a relevant reaction zone", "Wait for confirmation before considering an entry"] },
  { title: "Breakout + Retest", detail: "Study whether price can break a clearly defined level and hold it on a retest. A breakout alone is not confirmation.", steps: ["Identify a well-tested level", "Observe the breakout candle and participation", "Wait to see whether the level holds on retest"] },
  { title: "Risk-first Setup", detail: "Plan the invalidation point and position size before considering a trade. If the risk cannot be defined, skip the setup.", steps: ["Set a maximum planned risk", "Define the stop based on setup invalidation", "Calculate quantity and planned reward"] },
];

function RiskCalculator() {
  const [capital, setCapital] = useState("100000");
  const [risk, setRisk] = useState("1");
  const [entry, setEntry] = useState("25000");
  const [stop, setStop] = useState("24900");
  const result = useMemo(() => {
    const c = Number(capital), r = Number(risk), e = Number(entry), s = Number(stop);
    if (![c,r,e,s].every(Number.isFinite) || c <= 0 || r <= 0 || r > 100 || e <= 0 || s <= 0 || e === s) return null;
    const amount = c * r / 100;
    return { amount, quantity: Math.floor(amount / Math.abs(e-s)), distance: Math.abs(e-s) };
  }, [capital,risk,entry,stop]);
  return <div className="calculator-card">
    <div className="calculator-heading"><div><span className="eyebrow">PLAN BEFORE YOU TRADE</span><h3>Position risk calculator</h3></div><span className="calculator-icon">⌁</span></div>
    <p className="muted-copy">An educational sizing aid based on your inputs. It does not account for slippage, fees or lot-size rules.</p>
    <div className="calc-fields">
      <label>Trading capital (₹)<input type="number" min="1" value={capital} onChange={e=>setCapital(e.target.value)} /></label>
      <label>Risk per trade (%)<input type="number" min="0.01" max="100" step="0.1" value={risk} onChange={e=>setRisk(e.target.value)} /></label>
      <label>Entry price<input type="number" min="0.01" value={entry} onChange={e=>setEntry(e.target.value)} /></label>
      <label>Stop-loss price<input type="number" min="0.01" value={stop} onChange={e=>setStop(e.target.value)} /></label>
    </div>
    {result ? <div className="calc-result"><div><span>PLANNED RISK</span><strong>₹{result.amount.toLocaleString("en-IN",{maximumFractionDigits:2})}</strong></div><div><span>EST. QUANTITY</span><strong>{result.quantity.toLocaleString("en-IN")}</strong></div><div><span>PRICE DISTANCE</span><strong>{result.distance.toLocaleString("en-IN")}</strong></div></div> : <p className="calc-error">Enter valid positive values. Entry and stop-loss must be different.</p>}
  </div>;
}

function Features() {
  const [activeStrategy, setActiveStrategy] = useState(0);
  return <>
    <section className="section intro-section" id="learn">
      <div className="section-heading"><span className="eyebrow">THE LEARNING FRAMEWORK</span><h2>Build your market understanding<br /><span>one concept at a time.</span></h2><p>Trading is a skill that takes study, practice and risk control. Explore the foundations below and develop a repeatable decision-making process.</p></div>
      <div className="topic-grid">{topics.map(item=><article className="topic-card" key={item.n}><div className="topic-top"><span>{item.n}</span><span className="topic-icon">{item.icon}</span></div><div className="topic-tag">{item.tag}</div><h3>{item.title}</h3><p>{item.text}</p><a href="#strategies">Explore concept <span>↗</span></a></article>)}</div>
    </section>
    <section className="section strategy-section" id="strategies">
      <div className="strategy-layout"><div className="strategy-intro"><span className="eyebrow">FROM THEORY TO PRACTICE</span><h2>Think in setups.<br /><span>Not predictions.</span></h2><p>Explore example frameworks for studying the market. These are educational concepts, not live trade calls or guaranteed strategies.</p><div className="strategy-tabs" role="tablist" aria-label="Strategy examples">{strategies.map((s,i)=><button key={s.title} role="tab" aria-selected={activeStrategy===i} className={activeStrategy===i?"active":""} onClick={()=>setActiveStrategy(i)}><span>0{i+1}</span>{s.title}<b>↗</b></button>)}</div></div>
        <div className="strategy-detail"><div className="detail-top"><span>STRATEGY STUDY / 0{activeStrategy+1}</span><span className="detail-mark">TS.</span></div><div className="mini-chart" aria-hidden="true"><div className="chart-level level-a"/><div className="chart-level level-b"/><svg viewBox="0 0 520 190" role="img" aria-label="Illustrative price movement diagram"><path d="M5 145 L42 125 L75 139 L110 85 L145 102 L177 60 L210 82 L242 48 L274 74 L310 35 L345 57 L378 24 L410 49 L445 18 L515 30" fill="none" stroke="#d9b66e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 145 L42 125 L75 139 L110 85 L145 102 L177 60 L210 82 L242 48 L274 74 L310 35 L345 57 L378 24 L410 49 L445 18 L515 30 L515 190 L5 190Z" fill="url(#goldFill)" opacity=".25"/><defs><linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b66e"/><stop offset="1" stopColor="#d9b66e" stopOpacity="0"/></linearGradient></defs></svg></div><h3>{strategies[activeStrategy].title}</h3><p>{strategies[activeStrategy].detail}</p><ol>{strategies[activeStrategy].steps.map(step=><li key={step}>{step}</li>)}</ol><div className="detail-foot"><span>ILLUSTRATIVE STUDY ONLY</span><span>NO LIVE SIGNALS</span></div></div></div>
    </section>
    <section className="section tools-section" id="tools"><div className="tools-copy"><span className="eyebrow">A PRACTICAL TRADING TOOL</span><h2>Know your risk<br /><span>before your entry.</span></h2><p>Use this simple calculator to understand how stop distance and planned risk affect estimated quantity. Always verify contract specifications and execution costs with your broker.</p><div className="tool-note"><span>✳</span><div><b>Discipline starts with a plan</b><small>Risk limits are personal. This calculator does not recommend a trade.</small></div></div></div><RiskCalculator /></section>
    <section className="learning-banner"><div><span className="eyebrow">YOUR NEXT STEP</span><h2>Turn market curiosity<br />into structured learning.</h2><p>Explore our educational webinar and learn the concepts behind a planned trading approach.</p></div><button className="gold-button" onClick={handlePayment}>Explore the ₹199 webinar <span>↗</span></button></section>
  </>;
}
export default Features;
