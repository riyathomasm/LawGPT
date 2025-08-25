import React from "react";
import "../style/hero.css";

export default function Hero({ user }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Welcome to LegalBot</h1>
        <p>
          Your AI-powered legal assistant — here to provide quick answers, guidance,
          and resources for all your legal queries.
        </p>
        {!user && <button className="hero-btn">Get Started</button>}
      </div>
      <div className="hero-image">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2874/2874790.png"
          alt="Legal Assistant"
        />
      </div>
    </section>
  );
}
