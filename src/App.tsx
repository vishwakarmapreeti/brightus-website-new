import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/ProductsPage";

import "./App.css";
import About from "./components/About";
import AboutPage from "./pages/AboutPage"; 
import Services from "./components/Services";
import ServicePage from "./pages/ServicesPage";
import Layout from "./components/Layout";
import ContactPage from "./pages/ContactPage";
import ProductCategories from "./components/ProductCategories";
import ProductCategoriespage from "./pages/ProductCategoriespage";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route element={<Layout />} >
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          
  <Route path="/" element={<ProductCategories/>} />
          <Route path="/product/:id" element={<ProductCategoriespage />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-page" element={<AboutPage />} />
          <Route path="/services" element={<Services />} />

          <Route path="/service-page" element={<ServicePage />} />

          <Route path="/service-page/:id" element={<ServicePage />} />

          <Route path="/contact" element={<ContactPage/>} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;







