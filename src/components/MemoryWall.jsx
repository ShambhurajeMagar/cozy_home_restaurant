import React from 'react';
import './MemoryWall.css';

const MemoryWall = () => {
  return (
    <section className="memory-section">
      <div className="memory-header">
        <h2 className="memory-title">A few memories</h2>
      </div>
      
      <div className="scrapbook-container">
        {/* Photo 1: Bread */}
        <div className="scrapbook-item photo bread-photo">
          <img src="/memory_bread.png" alt="Fresh bread" />
          <div className="tape"></div>
        </div>
        
        {/* Decorative Note */}
        <div className="scrapbook-item note handwritten">
          "The secret ingredient is always time."
          <div className="pin"></div>
        </div>
        
        {/* Photo 2: Coffee */}
        <div className="scrapbook-item photo coffee-photo">
          <img src="/memory_coffee.png" alt="Coffee by the window" />
          <div className="tape tape-corner"></div>
        </div>

        {/* Decorative Ticket/Tag */}
        <div className="scrapbook-item ticket">
          <span>Admit One</span>
          <br/>
          <span>To a Quiet Afternoon</span>
        </div>
        
        {/* Second Note */}
        <div className="scrapbook-item note-small handwritten">
          Table 3, pouring rain outside.
        </div>
      </div>
    </section>
  );
};

export default MemoryWall;
