import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Products from '../components/FeatureProducts';
import ProductCategories from '../components/ProductCategories';
import About from '../components/About';
import Services from '../components/Services';
import Clients from '../components/Clients';

const Home: React.FC = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Products />
      <ProductCategories />
      <About />
      <Services />
      <Clients />
  
    </div>
  );
};

export default Home;