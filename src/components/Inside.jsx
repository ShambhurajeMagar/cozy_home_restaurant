import React from 'react';
import './Inside.css';

const hotspots = [
  { top: '40%', left: '30%', label: 'the good chair' },
  { top: '65%', left: '50%', label: 'table for two' },
  { top: '30%', left: '75%', label: 'the tiny kitchen' },
  { top: '55%', left: '85%', label: 'where the cinnamon lives' }
];

const Inside = () => {
  return (
    <section id="inside" className="inside-section">
      <h2 className="inside-title">Come inside.</h2>
      
      <div className="inside-image-wrapper">
        <img src="/interior_cozy_table.png" alt="Cozy home interior" className="inside-image" />
        
        {hotspots.map((spot, idx) => (
          <div 
            key={idx} 
            className="hotspot" 
            style={{ top: spot.top, left: spot.left }}
          >
            <div className="hotspot-dot"></div>
            <div className="hotspot-label handwritten">{spot.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Inside;
