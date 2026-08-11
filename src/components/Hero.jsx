import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-image-container animate-fade-in">
        <img src="/hero_cozy_house.png" alt="A little cozy house" className="hero-image" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <h1 className="hero-title">
          <span>A little home.</span>
          <span>A little food.</span>
          <span>A lot of comfort.</span>
        </h1>
        
        <p className="hero-subtitle">
          Welcome to Little Cozy Home — a tiny imaginary restaurant tucked away somewhere between a Sunday afternoon and your grandmother’s kitchen.
        </p>
        
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
            See the Menu
          </button>
          <button className="btn-outline" onClick={() => document.getElementById('inside').scrollIntoView({ behavior: 'smooth' })}>
            Come Inside
          </button>
        </div>

        <div className="hero-note handwritten">
          open when you're hungry :)
        </div>
      </div>
    </section>
  );
};

export default Hero;
