import React from 'react';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Inside from './components/Inside';
import LittleThings from './components/LittleThings';
import MemoryWall from './components/MemoryWall';
import VisitUs from './components/VisitUs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Hero />
      <Story />
      <Menu />
      <Inside />
      <LittleThings />
      <MemoryWall />
      <VisitUs />
      <Footer />
    </div>
  );
}

export default App;
