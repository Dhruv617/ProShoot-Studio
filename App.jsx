import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>ProShoot Studio - Professional Product Photography</title>
        <meta name="description" content="Transform your products with stunning professional photography. Specializing in e-commerce, lifestyle, and commercial product shoots that drive sales." />
        <meta property="og:title" content="ProShoot Studio - Professional Product Photography" />
        <meta property="og:description" content="Transform your products with stunning professional photography. Specializing in e-commerce, lifestyle, and commercial product shoots that drive sales." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-purple-950">
        <Header />
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Contact />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;