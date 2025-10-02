import React from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
  Camera,
  Film,
  Lightbulb,
  Settings,
  Zap,
  Users,
  Award,
  Globe,
} from "lucide-react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Services.css";

const Services: React.FC = () => {
  const navigate = useNavigate();

  const services = [
    {
      id: 1,
      icon: <Camera size={32} />,
      title: "Professional Consultation",
      description:
        "Expert guidance to help you choose the perfect lighting setup for your specific needs and budget.",
      features: [
        "High-end LED panels",
        "Color temperature control",
        "Wireless DMX control",
        "Professional mounting systems",
      ],
    },
    {
      id: 2,
      icon: <Film size={32} />,
      title: "Installation & Setup",
      description:
        "Professional installation services ensuring optimal performance and safety for your lighting systems.",
      features: [
        "Certified Installation",
        "Safety Compliance",
        "Performance Optimization",
        "Continuous lighting solutions",
      ],
    },
    {
      id: 3,
      icon: <Lightbulb size={32} />,
      title: "24/7 Technical Support",
      description:
        "Round-the-clock technical assistance to keep your productions running smoothly without interruption..",
      features: [
        "Remote Diagnostics",
        "Video Tutorials",
        "On-Site Guidance",
        "On-Site Emergency Support",
      ],
    },
    {
      id: 4,
      icon: <Settings size={32} />,
      title: "Extended Warranty",
      description:
        "Comprehensive warranty programs that protect your investment with coverage beyond standard terms..",
      features: [
        "Industry-Leading Coverage",
        "Comprehensive Support",
        "Peace of Mind for Professionals",
        "Custom solutions",
      ],
    },
    {
      id: 5,
      icon: <Zap size={32} />,
      title: "Equipment Rental",
      description:
        "Professional lighting equipment rental services for short-term and long-term projects.",
      features: [
        "Daily and weekly rentals",
        "Delivery and pickup",
        "Technical assistance",
        "Maintenance included",
      ],
    },
    {
      id: 6,
      icon: <Users size={32} />,
      title: "Training & Workshops",
      description:
        "Professional training programs for lighting techniques and equipment operation.",
      features: [
        "Hands-on workshops",
        "Lighting fundamentals",
        "Advanced techniques",
        "Certification programs",
      ],
    },
    {
      id: 7,
      icon: <Award size={32} />,
      title: "Event Lighting",
      description:
        "Complete lighting solutions for corporate events, weddings, and special occasions.",
      features: [
        "Event planning support",
        "Custom lighting design",
        "On-site technicians",
        "Full setup and breakdown",
      ],
    },
    {
      id: 8,
      icon: <Globe size={32} />,
      title: "International Projects",
      description:
        "Global lighting solutions and support for international film and production projects.",
      features: [
        "Worldwide shipping",
        "Local support teams",
        "Custom documentation",
        "Multi-language support",
      ],
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="container-2">
        <div className="section-header">
          <h2 className="services-section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive lighting solutions and services for every creative
            need
          </p>
        </div>

        <div className="services-slider-container">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: ".services-button-next",
              prevEl: ".services-button-prev",
            }}
            pagination={{
              clickable: true,
              el: ".services-pagination",
            }}
            // autoplay={{
            //   delay: 4000,
            //   disableOnInteraction: false,
            // }}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 25,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="services-swiper"
          >
            {services.map((service) => (
              <SwiperSlide key={service.id}>
                <div className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <div className="service-content">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                    <ul className="service-features">
                      {service.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                    <button
                      className="service-btn"
                      onClick={() => navigate(`/service-page/${service.id}`)}
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="services-navigation">
            <button className="services-button-prev">
              {/* <FaArrowLeft /> */}
            </button>
            <button className="services-button-next">
              {/* <FaArrowRight /> */}
            </button>
          </div>

          {/* Custom Pagination */}
          <div className="services-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default Services;
