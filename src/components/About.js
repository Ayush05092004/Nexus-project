import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      {/* Animated background particles */}
      <div className="background-particles">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
      </div>

      <div className="about-content">
        {/* Main heading with glow effect */}
        <div className="heading-section">
          <h2 className="main-title">
            NEXUS BLR
          </h2>
          <div className="subtitle-container">
            <div className="line line-left"></div>
            <span className="subtitle">WHERE NIGHTS COME ALIVE</span>
            <div className="line line-right"></div>
          </div>
        </div>

        {/* Main content card */}
        <div className="content-card">
          <p className="intro-text">
            Welcome to <span className="highlight">Nexus BLR</span> – where Bengaluru's night comes alive! 
            We're not just throwing parties; we're creating experiences that pulse through your veins and echo in your memories. 
            From underground beats to rooftop revelry, we curate moments that define nightlife culture.
          </p>
          <p className="description-text">
            Born from Bengaluru's vibrant energy, Nexus BLR has become the heartbeat of the city's after-dark scene. 
            We bring together world-class DJs, cutting-edge production, and a community that knows how to celebrate life 
            without limits. Whether it's a intimate house session or a massive festival-style gathering, we deliver 
            experiences that transcend the ordinary.
          </p>
        </div>

        {/* Stats section */}
        <div className="stats-grid">
          {[
            { num: "500+", label: "Epic Nights" },
            { num: "50K+", label: "Party People" },
            { num: "100+", label: "Artists" },
            { num: "#1", label: "In Bengaluru" }
          ].map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-number">
                {stat.num}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="features-grid">
          {[
            {
              icon: "🎵",
              title: "Curated Sounds",
              desc: "From techno to hip-hop, house to EDM – we bring the beats that move you"
            },
            {
              icon: "✨",
              title: "Immersive Production",
              desc: "State-of-the-art lights, visuals, and sound systems that transform spaces"
            },
            {
              icon: "🎭",
              title: "Themed Experiences",
              desc: "Unique concepts and dress codes that make every event a story worth telling"
            }
          ].map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="cta-section">
          <p className="cta-title">
            Ready to experience the night differently?
          </p>
          <p className="cta-subtitle">
            Join the movement. Be part of the legend. This is Nexus BLR.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;