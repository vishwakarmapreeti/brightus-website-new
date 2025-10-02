import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  Wrench,
  Headphones,
  Shield,
  Truck,
  CheckCircle,
} from "lucide-react";
import "./ServicesPage.css";
import Footer from "../components/Footer";

const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const { serviceId } = useParams();

  const servicesData = [
    {
      id: 1,
      icon: <Camera size={60} />,
      title: "Professional Consultation",
      shortDescription:
        "Expert guidance to help you choose the perfect lighting setup for your specific needs and budget.",
      fullDescription:
        "At Brightus, we believe that exceptional cinema begins with exceptional lighting. Our mission is not just to supply cinematic lights, but to deliver professional consultation that elevates every production to world-class standards. Lighting is more than illumination – it defines mood, depth, and emotion on screen. That's why our consultation services are designed for filmmakers, production houses, and creative professionals who demand nothing less than perfection. We work closely with our clients to understand the artistic vision of each project and then craft a lighting strategy that blends cutting-edge technology with cinematic artistry.",
      expertise: [
        "Tailored Solutions",
        "Technical Precision",
        "Creative Partnership",
        "Technical Precision",
        "Creative Partnership",
      ],
      detailedFeatures: [
        "From ensuring precise CRI and colour temperature accuracy to advising on DMX integration, wireless app control, battery efficiency, and RGBFX presets, our experts provide tailored solutions that save time on set while maximizing creative impact.",
        "Whether it's designing an immersive studio setup or powering a large-scale live event, Brightus brings deep technical expertise and industry insight to every consultation.",
        "Trusted by professionals across film, television, advertising, and events, Brightus has become synonymous with premium quality and reliable performance.",
        "With us, you're not just purchasing lights - you're investing in a partnership that ensures your vision shines exactly the way you imagine it.",
        "With us, you're not just purchasing lights - you're investing in a partnership that ensures your vision shines exactly the way you imagine it.",
      ],
      conclusion:
        "Choose Brightus. Choose expertise, precision, and cinematic brilliance.",
      image: "/serivices1.jpg",
    },

    {
      id: 3,
      icon: <Headphones size={60} />,
      title: "24/7 Technical Support",
      shortDescription:
        "Round-the-clock technical assistance to keep your productions running smoothly without interruption.",
      fullDescription:
        "At Brightus, we know that in the world of cinema and live productions, timing is everything. A single technical delay can affect the entire workflow of a shoot or event. That is why we offer round-the-clock technical support, ensuring that our clients receive immediate assistance whenever and wherever they need it. Our dedicated support team is available 24/7, ready to troubleshoot, guide, and resolve any issues related to your cinematic lighting systems.",
      expertise: ["Remote Diagnostics", "Video Tutorials", "On-Site Guidance"],
      detailedFeatures: [
        "From DMX configuration and wireless app connectivity to firmware updates, brightness calibration, and RGB effect customization, our experts ensure that your equipment performs at its highest potential.",
        "We also provide remote assistance and on-site guidance to help clients integrate our lights seamlessly into their production setups.",
        "Whether it's fine-tuning colour temperature for perfect skin tones, extending battery runtime for outdoor shoots, or optimizing multi-light synchronization across large sets, our team delivers solutions with precision and speed.",
        "Trusted by filmmakers, studios, and creative professionals, Brightus sets itself apart by not just supplying world-class lights, but by backing them with world-class technical support.",
      ],
      conclusion:
        "Choose Brightus, where premium products meet uninterrupted technical reliability.",
      image: "/technicalSupport.jpg",
    },
    {
      id: 4,
      icon: <Shield size={60} />,
      title: "Extended Warranty",
      shortDescription:
        "Comprehensive warranty programs that protect your investment with coverage beyond standard terms.",
      fullDescription:
        "At Brightus, we don't just deliver cinematic lights - we deliver long-term confidence. Every product is engineered for demanding productions, and our extended warranty program is designed to give you complete peace of mind. Our commitment goes far beyond the initial purchase. By offering some of the industry's longest warranty periods, we ensure that your investment in Brightus lighting is protected year after year.",
      expertise: [
        "Industry-Leading Coverage",
        "Comprehensive Support",
        "Peace of Mind for Professionals",
      ],
      detailedFeatures: [
        "Hard Panel Lights - Backed with an unmatched 5-Year Warranty, reflecting our confidence in their durability and advanced engineering.",
        "Pixel Mate Light Pro - Covered with a 3-Year Warranty, ensuring consistent performance for creative professionals who rely on pixel-level precision.",
        "Pixel Tube Series - Supported by a 2-Year Warranty, safeguarding your portable and versatile tube lights against unexpected downtime.",
        "Our warranty coverage includes not just replacement and repair but also technical support, firmware updates, and calibration checks to keep your lights performing at peak quality.",
      ],
      conclusion:
        "With Brightus, you're not only investing in lights - you're securing a partnership built on trust, technology, and long-term performance.",
      image: "/extentedwarrenty.jpg",
    },
 
  ];

  useEffect(() => {
    if (serviceId) {
      const timer = setTimeout(() => {
        const element = document.getElementById(`service-${serviceId}`);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [serviceId]);

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-image-services">
          <img src="ourservices.jpg" alt="rofessional lighting services" />

          <div className="hero-overlay-1"></div>
          <div className="light-hover-area"></div>
        </div>


        <div className="hero-content">
          <h1 className="services-hero-title">
            Our <span className="highlight">Services</span>
          </h1>
          <p className="hero-subtitle">
            Comprehensive lighting solutions and support for every creative need
          </p>
        </div>
      </section>

      {/* Services Content */}
      <section className="services-content">
        <div className="content-container">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              id={`service-${service.id}`}
              className={`service-detail ${
                serviceId === service.id.toString() ? "highlighted" : ""
              }`}
            >
              <div className="service-detail-grid">
                <div className="service-detail-content">
                  <div className="service-detail-header">
                    <div className="service-detail-icon">{service.icon}</div>
                    <div>
                      <h2 className="service-detail-title">{service.title}</h2>
                      <p className="service-detail-subtitle">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="service-detail-description">
                    <p>{service.fullDescription}</p>
                  </div>

                  <div className="service-expertise">
                    <h3>Our Expertise in Action</h3>
                    <div className="expertise-grid">
                      {service.expertise.map((item, idx) => (
                        <div key={idx} className="expertise-item">
                          <CheckCircle size={20} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="service-features">
                    <h3>What We Offer</h3>
                    <ul className="features-list">
                      {service.detailedFeatures.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>


                  {/* <div className="service-extra-grid">
  <div className="service-expertise">
    <h3>Our Expertise in Action</h3>
    <div className="expertise-grid">
      {service.expertise.map((item, idx) => (
        <div key={idx} className="expertise-item">
          <CheckCircle size={20} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  </div>

  <div className="service-features">
    <h3>What We Offer</h3>
    <ul className="features-list">
      {service.detailedFeatures.map((feature, idx) => (
        <li key={idx}>{feature}</li>
      ))}
    </ul>
  </div>
</div> */}


                  <div className="service-conclusion">
                    <p className="conclusion-text">{service.conclusion}</p>
                  </div>
                </div>

                <div className="service-detail-image">
                  <img src={service.image} alt={service.title} />
                  <div className="service-image-overlay"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

  
    </div>
  );
};

export default ServicesPage;
