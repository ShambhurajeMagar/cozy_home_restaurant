import React from 'react';
import './LittleThings.css';

const thingsData = [
  {
    title: "Made at home",
    text: "Everything starts in our tiny kitchen."
  },
  {
    title: "Only a few tables",
    text: "Because crowded isn't really our thing."
  },
  {
    title: "Come as you are",
    text: "No dress code. Socks are perfectly acceptable."
  },
  {
    title: "Stay a little longer",
    text: "There's nowhere else you need to be."
  }
];

const LittleThings = () => {
  return (
    <section className="little-things-section">
      <div className="little-things-grid">
        {thingsData.map((thing, idx) => (
          <div key={idx} className="thing-card">
            <h4 className="thing-title">{thing.title}</h4>
            <p className="thing-text">{thing.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LittleThings;
