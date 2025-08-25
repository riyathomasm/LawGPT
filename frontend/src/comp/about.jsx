import React from "react";
import { Scale, Users, Target, Award } from "lucide-react";
import "../style/about.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-wrapper">
        <h1 className="about-title">About LAW GPT</h1>

        {/* Intro */}
        <div className="about-intro">
          <p>
            LAW GPT is a cutting-edge AI-powered legal assistant designed to
            revolutionize how legal professionals and individuals interact with
            legal documents. Our advanced artificial intelligence technology
            provides instant document analysis, risk assessment, and legal
            insights to help you make informed decisions.
          </p>
          <p>
            Founded by a team of legal experts and AI researchers, LAW GPT
            combines decades of legal expertise with the latest advancements in
            natural language processing and machine learning to deliver
            accurate, reliable, and actionable legal analysis.
          </p>
        </div>

        {/* Mission & Team */}
        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">
              <Target size={32} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To democratize legal knowledge and make professional legal
              analysis accessible to everyone through innovative AI technology.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <Users size={32} />
            </div>
            <h3>Our Team</h3>
            <p>
              A diverse team of legal professionals, AI engineers, and data
              scientists working together to build the future of legal
              technology.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="why-container">
          <h2>Why Choose LAW GPT?</h2>
          <div className="why-grid">
            <div className="why-item">
              <Scale />
              <h4>Accuracy</h4>
              <p>
                Our AI models are trained on millions of legal documents with a
                95%+ accuracy rate.
              </p>
            </div>

            <div className="why-item">
              <Award />
              <h4>Expertise</h4>
              <p>
                Developed by legal experts and continuously refined by
                practicing attorneys.
              </p>
            </div>

            <div className="why-item">
              <Users />
              <h4>Support</h4>
              <p>
                24/7 customer support and dedicated account management for
                enterprise clients.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
