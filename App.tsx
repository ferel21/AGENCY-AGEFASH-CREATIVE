
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Pricing from './components/Pricing';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProductManagement from './components/ProductManagement';
import Products from './components/Products';

const App: React.FC = () => {
  return (
    <div className="bg-[#F9F7F5] text-gray-800">
      <Header />
      <main>
        <Hero />
        <About />
        <ProductManagement />
        <Products />
        <Pricing />
        <Portfolio />
        <Testimonials />
        <Blog />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;