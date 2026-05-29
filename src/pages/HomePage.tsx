import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import AppPreview from '../components/AppPreview';
import StatsSection from '../components/StatsSection';
import Pricing from '../components/Pricing';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a1628] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <AppPreview />
        <StatsSection />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
