import React from "react";
import "../App.css";
import ParticleBackground from './ParticleBackground';
import EventCarousel3D from './EventCarousel3D';
import StatsAndPhotoWall from './StatsAndPhotoWall';

const Home = () => {
  return (
    <div>
      {/* Hero Section with Particle Background */}
      <div className="home-section relative" style={{ position: 'relative', zIndex: 1 }}>
        <ParticleBackground />
        <div className="home-overlay" style={{ position: 'relative', zIndex: 2 }} />
        <div className="hero" style={{ position: 'relative', zIndex: 3 }}>
          <h1 className="glow-text">NEXUS BLR</h1>
          <p className="tagline">Where the Beat Never Stops 🎧</p>
          <div className="hero-cta">
            <a href="#events" className="btn gradient-btn">Explore Events</a>
          </div>

          <div className="floating-shapes">
            <span className="shape s1" />
            <span className="shape s2" />
            <span className="shape s3" />
          </div>
        </div>
      </div>

      {/* Events Carousel Section */}
      <section id="events" style={{ position: 'relative', zIndex: 2 }}>
        <EventCarousel3D />
      </section>

      {/* Stats and Photo Wall Section */}
      <section style={{ position: 'relative', zIndex: 2 }}>
        <StatsAndPhotoWall />
      </section>
    </div>
  );
};

export default Home;