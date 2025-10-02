import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Play, Download, ExternalLink, Plus, Minus, Star, Heart, Share2, ShoppingCart } from 'lucide-react';
import './ProductCategoriespage.css';

const ProductCategoriespage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {id}=useParams<{id:string}>();

    const { product } = location.state || { product: null };

      if (!product) {
    return (
      <div>
        <p>Product not found.</p>
        <button onClick={() => navigate("/")}>Back to Products</button>
      </div>
    );
  }
  const { categoryName } = location.state || { categoryName: 'Professional Lighting' };
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  

  const productImages = [
    "https://images.pexels.com/photos/7991632/pexels-photo-7991632.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/7991455/pexels-photo-7991455.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/7991466/pexels-photo-7991466.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/7991610/pexels-photo-7991610.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/7991632/pexels-photo-7991632.jpeg?auto=compress&cs=tinysrgb&w=800"
  ];

  const specifications = [
    { label: "Light Source", value: "Full-spectrum COB LED" },
    { label: "Power Consumption", value: "300W" },
    { label: "Luminous Flux", value: "32,000 lm" },
    { label: "Color Temperature", value: "2700K-6500K" },
    { label: "CRI", value: "≥95" },
    { label: "TLCI", value: "≥95" },
    { label: "Beam Angle", value: "15°-60° (with reflector)" },
    { label: "Dimming Range", value: "0-100%" },
    { label: "Control", value: "DMX512, App, Manual" },
    { label: "Power Supply", value: "AC 100-240V 50/60Hz" },
    { label: "Operating Temperature", value: "-10°C to +45°C" },
    { label: "Dimensions", value: "280×280×165mm" },
    { label: "Weight", value: "2.8kg" },
    { label: "Mounting", value: "5/8\" Baby Pin" }
  ];

  const accessories = [
    {
      name: "Fresnel Lens",
      image: "https://images.pexels.com/photos/7991610/pexels-photo-7991610.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "$299"
    },
    {
      name: "Barn Doors",
      image: "https://images.pexels.com/photos/7991455/pexels-photo-7991455.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "$199"
    },
    {
      name: "Softbox",
      image: "https://images.pexels.com/photos/7991466/pexels-photo-7991466.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "$399"
    },
    {
      name: "Light Stand",
      image: "https://images.pexels.com/photos/7991632/pexels-photo-7991632.jpeg?auto=compress&cs=tinysrgb&w=300",
      price: "$159"
    }
  ];

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  return (
    <div className="product-page">
      {/* Header Navigation */}
      <header className="product-header1">
        <div className="container">
          <div className="header-content">
            <button onClick={() => navigate('/')} className="back-button">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Products</span>
            </button>
            <div className="header-actions">
              <button className="action-btn">
                <Share2 className="w-5 h-5" />
              </button>
              <button 
                className={`action-btn ${isWishlisted ? 'active' : ''}`}
                onClick={() => setIsWishlisted(!isWishlisted)}
              >
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Product Section */}
      <section className="product-section">
        <div className="container">
          <div className="product-grid">
            {/* Product Gallery */}
            <div className="product-gallery">
              <div className="main-image-container">
                <button className="nav-btn prev" onClick={prevImage}>
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="main-image">
                  <img 
                    src={productImages[selectedImage]} 
                    alt="Nebula Light Engine"
                  />
                </div>
                <button className="nav-btn next" onClick={nextImage}>
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
              
              <div className="thumbnail-strip">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={image} alt={`View ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info1">
              <div className="product-badges">
                <span className="badge new">NEW</span>
                <span className="badge professional">PROFESSIONAL</span>
              </div>
              
              <h1 className="product-title">Nebula Light Engine</h1>
              <p className="product-subtitle">Full-Spectrum COB LED Light</p>
              
              <div className="rating-section">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="star filled" />
                  ))}
                </div>
                <span className="rating-text">4.9 (127 reviews)</span>
              </div>
              
              <div className="price-section">
                <div className="price">$1,299.00</div>
                <div className="price-note">*Price may vary by region</div>
              </div>

              <div className="key-features">
                <h3>Key Features</h3>
                <ul>
                  <li>300W Full-spectrum COB LED</li>
                  <li>32,000 lm luminous flux</li>
                  <li>2700K-6500K color temperature</li>
                  <li>CRI ≥95, TLCI ≥95</li>
                  <li>DMX512 & App control</li>
                  <li>Professional mounting system</li>
                </ul>
              </div>

              <div className="purchase-section">
                <div className="quantity-section">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="qty-btn"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="quantity-display">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="qty-btn"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="action-buttons">
                  <button className="btn-primary">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button className="btn-secondary">Contact Dealer</button>
                </div>
              </div>

              <div className="download-section">
                <h4>Downloads & Resources</h4>
                <div className="download-grid">
                  <a href="#" className="download-card">
                    <Download className="w-5 h-5" />
                    <div>
                      <span>Product Datasheet</span>
                      <small>PDF, 2.4MB</small>
                    </div>
                  </a>
                  <a href="#" className="download-card">
                    <Download className="w-5 h-5" />
                    <div>
                      <span>User Manual</span>
                      <small>PDF, 5.1MB</small>
                    </div>
                  </a>
                  <a href="#" className="download-card">
                    <ExternalLink className="w-5 h-5" />
                    <div>
                      <span>Control App</span>
                      <small>iOS & Android</small>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="product-details">
        <div className="container">
          <div className="tabs-navigation">
            <button 
              className={`tab ${selectedTab === 'overview' ? 'active' : ''}`}
              onClick={() => setSelectedTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`tab ${selectedTab === 'specifications' ? 'active' : ''}`}
              onClick={() => setSelectedTab('specifications')}
            >
              Specifications
            </button>
            <button 
              className={`tab ${selectedTab === 'accessories' ? 'active' : ''}`}
              onClick={() => setSelectedTab('accessories')}
            >
              Accessories
            </button>
            <button 
              className={`tab ${selectedTab === 'support' ? 'active' : ''}`}
              onClick={() => setSelectedTab('support')}
            >
              Support
            </button>
          </div>

          <div className="tab-content">
            {selectedTab === 'overview' && (
              <div className="overview-content">
                <h2>Professional Lighting Redefined</h2>
                <p>
                  The Nebula Light Engine represents the pinnacle of LED lighting technology, 
                  designed for the most demanding professional applications. With its full-spectrum 
                  COB LED array and advanced control systems, it delivers unparalleled performance 
                  for film, television, and photography.
                </p>
                <p>
                  Featuring industry-leading color accuracy with CRI and TLCI ratings of ≥95, 
                  the Nebula ensures your subjects are rendered with perfect fidelity. The wide 
                  color temperature range of 2700K to 6500K provides the flexibility needed for 
                  any lighting scenario.
                </p>
                
                <h3>Advanced Control</h3>
                <p>
                  Take complete control with DMX512 compatibility, smartphone app integration, 
                  and manual controls. The Nebula seamlessly integrates into any professional 
                  lighting setup, from small studios to large-scale productions.
                </p>
              </div>
            )}

            {selectedTab === 'specifications' && (
              <div className="specifications-content">
                <h2>Technical Specifications</h2>
                <div className="specs-grid">
                  {specifications.map((spec, index) => (
                    <div key={index} className="spec-row">
                      <span className="spec-label">{spec.label}</span>
                      <span className="spec-value">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedTab === 'accessories' && (
              <div className="accessories-content">
                <h2>Compatible Accessories</h2>
                <p>Enhance your Nebula Light Engine with our professional accessories</p>
                <div className="accessories-grid">
                  {accessories.map((accessory, index) => (
                    <div key={index} className="accessory-card">
                      <div className="accessory-image">
                        <img src={accessory.image} alt={accessory.name} />
                      </div>
                      <div className="accessory-info">
                        <h4>{accessory.name}</h4>
                        <div className="accessory-price">{accessory.price}</div>
                        <button className="btn-accessory">
                          <Plus className="w-4 h-4" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedTab === 'support' && (
              <div className="support-content">
                <h2>Support & Resources</h2>
                <div className="support-grid">
                  <div className="support-card">
                    <h3>📚 Documentation</h3>
                    <ul>
                      <li><a href="#">Quick Start Guide</a></li>
                      <li><a href="#">User Manual</a></li>
                      <li><a href="#">Technical Specifications</a></li>
                      <li><a href="#">DMX Protocol Guide</a></li>
                    </ul>
                  </div>
                  <div className="support-card">
                    <h3>💻 Software</h3>
                    <ul>
                      <li><a href="#">Nanlux Control App (iOS)</a></li>
                      <li><a href="#">Nanlux Control App (Android)</a></li>
                      <li><a href="#">Firmware Updates</a></li>
                      <li><a href="#">DMX Profiles</a></li>
                    </ul>
                  </div>
                  <div className="support-card">
                    <h3>🛠️ Support</h3>
                    <ul>
                      <li><a href="#">Contact Technical Support</a></li>
                      <li><a href="#">Warranty Information</a></li>
                      <li><a href="#">Service Centers</a></li>
                      <li><a href="#">FAQ</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductCategoriespage;