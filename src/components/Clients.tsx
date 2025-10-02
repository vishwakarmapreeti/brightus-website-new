import React from 'react';
import './Clients.css';

const Clients: React.FC = () => {
  const clients = [
    {
      name: "Netflix",
      logo: "https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
      testimonial: "Nanlux lighting has been instrumental in achieving the cinematic quality we demand for our productions.",
      industry: "Streaming Platform"
    },
    {
      name: "BBC Studios",
      logo: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
      testimonial: "The reliability and color accuracy of Nanlux equipment consistently exceeds our expectations.",
      industry: "Broadcasting"
    },
    {
      name: "Warner Bros",
      logo: "https://images.pexels.com/photos/7991466/pexels-photo-7991466.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
      testimonial: "Professional grade lighting that delivers exceptional results in every production environment.",
      industry: "Film Studio"
    },
    {
      name: "Discovery Channel",
      logo: "https://images.pexels.com/photos/7991632/pexels-photo-7991632.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
      testimonial: "Durable, versatile, and innovative lighting solutions that adapt to any shooting scenario.",
      industry: "Documentary"
    },
    {
      name: "National Geographic",
      logo: "https://images.pexels.com/photos/7991455/pexels-photo-7991455.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
      testimonial: "Portable yet powerful lighting that performs flawlessly in challenging field conditions.",
      industry: "Nature & Science"
    },
    {
      name: "Sony Pictures",
      logo: "https://images.pexels.com/photos/7991624/pexels-photo-7991624.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
      testimonial: "The innovative features and build quality make Nanlux our preferred lighting partner.",
      industry: "Entertainment"
    }
  ];

  return (
    <section className="clients-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Trusted by Industry Leaders</h2>
          <p className="section-subtitle">
            Join thousands of professionals who trust Nanlux for their most important projects
          </p>
        </div>

        <div className="clients-showcase">
          <div className="client-logos">
            {clients.map((client, index) => (
              <div key={index} className="client-logo">
                <img src={client.logo} alt={client.name} />
                <div className="client-overlay">
                  <span>{client.name}</span>
                  <small>{client.industry}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials">
          {clients.slice(0, 3).map((client, index) => (
            <div key={index} className="testimonial-card">
              <div className="quote-mark">"</div>
              <p className="testimonial-text">{client.testimonial}</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <strong>{client.name}</strong>
                  <span>{client.industry}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;