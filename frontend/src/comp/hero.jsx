// Hero.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../style/hero.css";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1>Your Legal Assistant</h1>
        <p>
          Helping you navigate legal questions with clarity and confidence —
          anytime, anywhere.
        </p>
        <div className="buttonset">
          <button
            className="hero-btn"
            onClick={() => navigate("/upload")}
          >
            Get Started
          </button>
          <button className="demobtn">Demo</button>
        </div>
      </div>
    </section>
  );
}
