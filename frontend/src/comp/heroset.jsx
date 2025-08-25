import React from "react";
import "../style/heroset.css";

export default function HeroSet() {
  return (
    <section className="heroset">
      {/* Left Image Box */}
      <div className="heroset-left">
        <img src="/mop.avif" alt="Legal Illustration" />
      </div>

      {/* Right Text Box */}
      <div className="heroset-right">
        <h1>Your Legal Assistant</h1>
        <p>
          Your AI-powered legal assistant — here to provide quick answers,
          guidance, and resources for all your legal queries. Always ready,
          always reliable.
        </p>
        <div className="heroset-buttons">
          <button className="hero-btn">Get Started</button>
          <button className="demobtn">See Demo</button>
        </div>
      </div>
    </section>
  );
}
