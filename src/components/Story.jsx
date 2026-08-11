import React, { useEffect, useRef } from 'react';
import './Story.css';

const Story = () => {
  const storyRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      },
      { threshold: 0.2 }
    );
    if (storyRef.current) {
      observer.observe(storyRef.current);
    }
    return () => {
      if (storyRef.current) observer.unobserve(storyRef.current);
    };
  }, []);

  return (
    <section id="story" className="story-section" ref={storyRef}>
      <div className="story-content">
        <h2 className="story-title">It started with a little kitchen.</h2>
        <div className="story-text">
          <p>
            It was never meant to be a restaurant. It was just a small, noisy kitchen where friends would gather on rainy Tuesday evenings when the world felt too loud. We’d make huge pots of creamy mushroom pasta, slice slightly burnt garlic bread, and pour warm cups of tea.
          </p>
          <p>
            Eventually, friends started bringing their friends. The tiny wooden table by the window became the most coveted seat in the neighborhood. So, we painted a little sign, dusted off some extra chairs, and decided to leave the door open.
          </p>
          <p>
            Little Cozy Home isn't a place you go for a quick meal. It's a place you go when you need to slow down, listen to the rain, and remember what it feels like to be taken care of.
          </p>
        </div>
      </div>
      
      <div className="story-polaroid-container">
        <div className="polaroid">
          <img src="/kitchen_polaroid.png" alt="Kitchen at night" />
          <div className="polaroid-caption handwritten">Kitchen — 7:42 PM</div>
        </div>
        <div className="decorative-tape"></div>
      </div>
    </section>
  );
};

export default Story;
