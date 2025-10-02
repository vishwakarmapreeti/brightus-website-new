import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Users, Globe, Lightbulb } from 'lucide-react';
import './About.css';

const About: React.FC = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: <Award size={40}/>, number: "15+", label: "Years Experience" },
    { icon: <Users size={40} />, number: "10K+", label: "Happy Customers" },
    { icon: <Globe />, number: "50+", label: "Countries Served" },
    { icon: <Lightbulb />, number: "100+", label: "Products Launched" }
  ];

  const handleLearnMore = () => {
    navigate('/about-page');
  };

  return (
    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="about-title">
              Illuminating <span className="about-highlight">Innovation</span> Since 2008
            </h2>
            <p className="about-description">
              At Brightus, we're passionate about creating lighting solutions that empower 
              filmmakers, photographers, and content creators to bring their visions to life. 
              Our commitment to quality, innovation, and performance has made us a trusted 
              name in professional lighting worldwide.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h4>Cutting-Edge Technology</h4>
                  <p>Advanced LED technology with precision color control</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <Award size={24} />
                </div>
                <div>
                  <h4>Award-Winning Design</h4>
                  <p>Recognized globally for innovation and excellence</p>
                </div>
              </div>
            </div>

            <button className="about-cta-btn" onClick={handleLearnMore}>
              Learn More About Us
            </button>
          </div>

          <div className="about-image">
            <img 
              src="aboutus1.png" 
              alt="Professional lighting setup"
            />
            <div className="about-image-overlay"></div>
          </div>
        </div>

        <div className="stats-section">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-icon">
                {stat.icon}
              </div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;