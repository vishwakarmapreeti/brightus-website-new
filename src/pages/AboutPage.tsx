import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  Users,
  Globe,
  Lightbulb,
  Target,
  Eye,
  Heart,
  Star,
  Zap,
  Shield,
} from "lucide-react";
import "./AboutPage.css";
import Footer from "../components/Footer";

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: <Target />,
      title: "Innovation",
      description:
        "Continuously pushing the boundaries of lighting technology to create revolutionary solutions for the film industry",
    },
    {
      icon: <Heart />,
      title: "Quality",
      description:
        "Uncompromising commitment to excellence in every product, ensuring reliability and performance",
    },
    {
      icon: <Users />,
      title: "Partnership",
      description:
        "Building lasting relationships with our customers and partners through trust and collaboration",
    },
  ];

  const achievements = [
    { icon: <Award />, number: "15+", label: "Years of Excellence" },
    { icon: <Users />, number: "5000+", label: "Happy Clients" },
    // { icon: <Globe />, number: "25+", label: "Countries Served" },
    { icon: <Lightbulb />, number: "200+", label: "Products Delivered" },
  ];

  const features = [
    {
      icon: <Zap />,
      title: "Cutting-Edge Technology",
      description:
        "Advanced LED technology with precision color control and innovative features",
    },
    {
      icon: <Shield />,
      title: "Reliable Performance",
      description:
        "Built to withstand the demands of professional film production environments",
    },
    {
      icon: <Star />,
      title: "Award-Winning Design",
      description:
        "Recognized globally for innovation, excellence, and outstanding product design",
    },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="about-hero-background">
          <img src="aboutuscolorful.jpg" alt="Professional lighting setup" />
          <div className="hero-overlay-aboutus"></div>
        </div>
        <div className="about-hero-content">
          <h1 className="about-hero-title">
            About <span className="highlight1">Us</span>
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content">
        <div className="content-container">
          {/* Introduction Section */}
          <div className="intro-section">
            <div className="intro-grid">
              <div className="intro-content">
                <h2 className="about-section-title">
                  Future of Professional Lighting
                </h2>
                <p className="intro-text">
                  Brightus is a trusted name in the world of professional
                  cinematic and studio lighting solutions. Established with a
                  vision to deliver world-class lighting equipment to
                  filmmakers, production houses, and creative professionals,
                  Brightus specializes in offering cutting-edge technologies
                  that enhance every frame with brilliance and precision.
                </p>
              </div>
              <div className="intro-image">
                <img src="aboutus3.jpg" alt="Professional film equipment" />
                <div className="intro-image-overlay"></div>
              </div>
            </div>
          </div>

          {/* Story Section */}
          <div className="story-section">
            <h2 className="about-section-title">Our Story</h2>
            <div className="story-grid">
              <div className="story-content">
                <div className="story-block">
                  <h3>The Beginning</h3>
                  <p>
                    Our journey began with a deep understanding of the film
                    industry's need for reliable, versatile, and
                    high-performance lighting. To meet these demands, Brightus
                    developed its own range of Mat Lights, designed and
                    engineered in collaboration with leading manufacturers in
                    China.
                  </p>
                </div>

                <div className="story-block">
                  <h3>Innovation & Excellence</h3>
                  <p>
                    These lights combine innovation, durability, and efficiency,
                    making them the perfect choice for modern film productions
                    and studios. As a brand committed to excellence, Brightus is
                    also proud to be the exclusive dealer of EV Light and Aton
                    Lite in India.
                  </p>
                </div>

                <div className="story-block">
                  <h3>Global Partnerships</h3>
                  <p>
                    Both of these globally recognized lighting brands are known
                    for their advanced technology, premium build quality, and
                    industry-leading performance. Through these partnerships,
                    Brightus brings to the Indian market an unmatched range of
                    lighting solutions.
                  </p>
                </div>
              </div>

              <div className="story-image">
                <img src="aboutus2.jpg" alt="Film production setup" />
                <div className="image-overlay-1"></div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="features-section">
            <h2 className="about-section-title">Why Choose Brightus</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="mission-vision">
            <div className="mission-card">
              <div className="card-icon">
                <Target size={50} />
              </div>
              <h3>Our Mission</h3>
              <p>
                At Brightus, our mission is simple: to empower storytellers with
                the right lighting tools that bring their vision to life. We
                believe that light is not just a technical necessity but also a
                creative element that defines the mood, atmosphere, and impact
                of every shot.
              </p>
            </div>

            <div className="mission-card">
              <div className="card-icon">
                <Eye size={50} />
              </div>
              <h3>Our Vision</h3>
              <p>
                Whether it's for films, television, advertising, or content
                creation, our products ensure that professionals can work with
                confidence and achieve uncompromised results. With innovation,
                trust, and customer satisfaction at the heart of everything we
                do, Brightus continues to illuminate the path for filmmakers and
                creators across the industry.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="values-section">
            <h2 className="about-section-title">Our Core Values</h2>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div className="achievements-section">
            <h2 className="about-section-title">Our Achievements</h2>
            <div className="achievements-grid">
              {achievements.map((achievement, index) => (
                <div key={index} className="achievement-card">
                  <div className="achievement-icon">{achievement.icon}</div>
                  <div className="achievement-number">{achievement.number}</div>
                  <div className="achievement-label">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action
          <div className="cta-section">
            <div className="cta-content">
              <h2>Ready to Illuminate Your Vision?</h2>
              <p>Discover our range of professional lighting solutions and take your productions to the next level.</p>
              <div className="cta-buttons">
                <button className="cta-btn primary">Explore Products</button>
                <button className="cta-btn secondary">Contact Us</button>
              </div>
            </div>
          </div> */}
        </div>
      </section>
      {/* <Footer/> */}
    </div>
  );
};

export default AboutPage;
