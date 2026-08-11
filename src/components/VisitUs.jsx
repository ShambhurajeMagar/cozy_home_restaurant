import React from 'react';
import './VisitUs.css';

const VisitUs = () => {
  return (
    <section className="visit-section">
      <div className="visit-content">
        <h2 className="visit-title">Somewhere on a quiet little street.</h2>
        <p className="visit-subtitle">Look for the house with the warm yellow window.</p>
        
        <div className="visit-details">
          <div className="detail-block">
            <strong>Open Tuesday — Sunday</strong>
            <p>5:00 PM — 10:30 PM</p>
          </div>
          
          <div className="detail-grid">
            <div className="detail-item">
              <span className="label">Tables:</span>
              <span className="value">6</span>
            </div>
            <div className="detail-item">
              <span className="label">Mood:</span>
              <span className="value">Cozy</span>
            </div>
            <div className="detail-item">
              <span className="label">Dress code:</span>
              <span className="value">Whatever you're comfortable in</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="visit-map">
        <img src="/map_illustration.png" alt="A tiny hand-drawn map" className="map-image" />
      </div>
    </section>
  );
};

export default VisitUs;
