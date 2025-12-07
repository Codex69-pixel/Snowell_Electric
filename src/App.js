import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';

import { CartProvider } from './components/contexts/CartContext';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
// Import the Products component
import Products from './components/products/products';
import Title from './components/Title/Title';
import About from './components/About/About';
import Campus from './components/Campus/Campus';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

import ProductSlider from './components/ProductSlider';
import FloatingCart from './components/FloatingCart';
import Checkout from './components/Checkout';

const sampleProducts = [
  {
    id: 'prod-1',
    name: 'Solar LED Bulb',
    price: 12.99,
    image: '/5W-LED-SOLAR-BULB.webp',
    description: 'Energy-efficient LED bulb with solar charging capability.'
  },
  {
    id: 'prod-2',
    name: 'Portable Power Bank',
    price: 29.5,
    image: '/Anker-Power-Bank-10000mAh-30w-Portable-Charger.png',
    description: 'High-capacity power bank for charging devices on the go.'
  },
  {
    id: 'prod-3',
    name: 'Smart Thermostat',
    price: 89.99,
    image: '/smart thermostat.jpg',
    description: 'Wi-Fi enabled thermostat to save energy and add comfort.'
  }
];

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Navbar />
          
          {/* Hero section remains full-width with background */}
          <Hero />

          <Routes>
            {/* HOME PAGE - Simply add Products after Hero */}
            <Route
              path="/"
              element={
                <>
                  {/* Products component added here */}
                  <div className="container">
                    <Products />
                  </div>

                  <div className="container">
                    <Title subTitle="Our Products" title="What we offer" />
                    <ProductSlider products={sampleProducts} />
                  </div>

                  <Title subTitle="GALLERY" title="SNOWELL photos" />
                  <Campus />

                  <Title subTitle="TESTIMONIALS" title="What the customers says" />
                  <Testimonials />

                  <Title subTitle="Contact Us" title="Get in TOUCH" />
                  <Contact />
                </>
              }
            />

            {/* Keep all other routes exactly as they were */}
            <Route
              path="/products"
              element={
                <div className="container">
                  <Title subTitle="Our Products" title="What we offer" />
                  <ProductSlider products={sampleProducts} />
                </div>
              }
            />

            <Route path="/About" element={<About />} />

            <Route path="/checkout" element={<Checkout />} />

            <Route
              path="/gallery"
              element={
                <>
                  <Title subTitle="GALLERY" title="SNOWELL photos" />
                  <Campus />
                </>
              }
            />

            <Route
              path="/testimonials"
              element={
                <>
                  <Title
                    subTitle="TESTIMONIALS"
                    title="What the customers says"
                  />
                  <Testimonials />
                </>
              }
            />

            <Route
              path="/contact"
              element={
                <>
                  <Title subTitle="Contact Us" title="Get in TOUCH" />
                  <Contact />
                </>
              }
            />
          </Routes>

          <FloatingCart />
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;