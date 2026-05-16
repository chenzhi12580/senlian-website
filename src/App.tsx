import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Problems from './components/sections/Problems';
import Solutions from './components/sections/Solutions';
import Scenes from './components/sections/Scenes';
import Cases from './components/sections/Cases';
import WhyUs from './components/sections/WhyUs';
import AgentDemo from './components/sections/AgentDemo';
import Contact from './components/sections/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-sen-cool-50">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Problems />
        <Solutions />
        <Scenes />
        <Cases />
        <WhyUs />
        <AgentDemo />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
