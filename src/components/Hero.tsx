import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">Welcome to The Bake bar</h1>
          <p className="hero-subtitle">Catching Sweet Delights</p>
          <p className="hero-description">
            Indulge in our freshly baked cakes, pastries, and sweet treats. 
            Made with love and the finest ingredients to bring sweetness to your day.
          </p>
          <button className="cta-button" onClick={() => {
            const menuSection = document.getElementById('menu');
            if (menuSection) {
              menuSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}>
            View Our Menu
          </button>
        </div>
        <div className="hero-image">
          <div className="bunny-cake-illustration">
            <div className="bunny">
              <div className="bunny-body"></div>
              <div className="bunny-ears">
                <div className="ear left"></div>
                <div className="ear right"></div>
              </div>
              <div className="bunny-face">
                <div className="eye left-eye"></div>
                <div className="eye right-eye"></div>
                <div className="nose"></div>
                <div className="cheek left-cheek"></div>
                <div className="cheek right-cheek"></div>
              </div>
            </div>
            <div className="cake">
              <div className="cake-layer bottom"></div>
              <div className="cake-layer middle"></div>
              <div className="cake-layer top"></div>
              <div className="strawberry"></div>
              <div className="strawberry-leaf"></div>
            </div>
            <div className="heart"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;