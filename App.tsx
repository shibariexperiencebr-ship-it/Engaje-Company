import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import Trajectory from './components/Trajectory';
import Testimonials from './components/Testimonials';
import Investment from './components/Investment';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ExitPopup from './components/ExitPopup';

function App() {
  return (
    <div className="min-h-screen bg-bg-deep flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Pillars />
        <Trajectory />
        <Testimonials />
        <Investment />
        <FAQ />
      </main>
      <Footer />
      <ExitPopup />
    </div>
  );
}

export default App;