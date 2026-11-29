import React from 'react';

function Testimonial() {
  return (
    <section className="testimonial">
      <blockquote>
        <div aria-hidden="true" style={{fontWeight:"lighter",fontSize:"3.5em",fontFamily:"Georgia,serif",color:"#d9b66e"}}>“</div>
        <p>Good trading decisions begin with a clear process: understand the context, define the risk and respect your plan.</p>
        <cite>THE TRADING STRATEGY APPROACH <p className="stars">LEARN · PLAN · REVIEW</p></cite>
      </blockquote>
    </section>
  );
}
export default Testimonial;
