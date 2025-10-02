import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [

     {
      image: "/hero4.jpg",
      // title: "Professional Lighting Solutions",
      // subtitle: "For Every Vision",
      // description: "Illuminate your creativity with cutting-edge LED lighting technology designed for professionals who demand excellence."
    },
    {
      image: "/hero1.jpg",
      // title: "Professional Lighting Solutions",
      // subtitle: "For Every Vision",
      // description: "Illuminate your creativity with cutting-edge LED lighting technology designed for professionals who demand excellence."
    },
    {
      image: "/hero2.jpg",
      // title: "Advanced LED Technology",
      // subtitle: "Precision Control",
      // description: "Experience unmatched color accuracy and control with our state-of-the-art LED lighting systems."
    },
    {
      image: "/hero3.jpg",
      // title: "Studio Grade Equipment",
      // subtitle: "Professional Results",
      // description: "Trusted by filmmakers and photographers worldwide for consistent, reliable performance."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToProducts = () => {
    const element = document.getElementById('products');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-carousel">
        {slides.map((slide, index) => (
          <div 
            key={index} 
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="hero-background">
              <img 
                src={slide.image} 
                alt="Professional Lighting Equipment"
                className="hero-image"
              />
              <div className="hero-overlay"></div>
            </div>
            
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="title-line">{slide.title}</span>
                <span className="title-line highlight">{slide.subtitle}</span>
              </h1>
              <p className="hero-subtitle">
                {slide.description}
              </p>
              {/* <div className="hero-buttons">
                <button className="btn-primary">Explore Products</button>
                <button className="btn-secondary">Watch Demo</button>
              </div> */}
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-btn prev" onClick={prevSlide}>
        <ChevronLeft size={24} />
        
      </button>
      <button className="carousel-btn next" onClick={nextSlide}>
        <ChevronRight size={24} />
      </button>

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      <div className="scroll-indicator" onClick={scrollToProducts}>
        <ChevronDown size={32} />
        <span>Discover More</span>
      </div>
    </section>
  );
};

export default Hero;