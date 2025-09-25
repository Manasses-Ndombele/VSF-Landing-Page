import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Learning from './components/Learning';
import Community from './components/Community';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Support from './components/Support';
import Modules from './components/Modules';
import Results from './components/Results';
import SpecialOffer from './components/SpecialOffer';
import Guarantee from './components/Guarantee';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Learning />
      <Community />
      <Testimonials />
      <FAQ />
      <Support />
      <Modules />
      <Results />
      <SpecialOffer />
      <Guarantee />
      <Footer />
    </div>
  );
}

export default App;