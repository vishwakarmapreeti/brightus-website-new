import React from "react";
import { Star } from "lucide-react";
import "./FeatureProducts.css";

const Products: React.FC = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Mate Light",
      category: "Best Seller",
      image: "/feature1.png",
      rating: 4.9,
      reviews: 127,
      features: [
        "7200 Lux Output",
        "CRI 96+ True Color",
        "RGB & Bi-Color Modes",
        "Wireless App Control",
      ],
      badge: "Best Seller",
      badgeColor: "#ff4757",
    },
    {
      id: 2,
      name: "Battery Dragon",
      category: "COB LED",
      image: "/feature3.png",
      rating: 4.8,
      reviews: 89,
      features: [
        "20W RGBW 4-in-1 LED Output",
        "IP66 Waterproof & IK07 Rated",
        "Wireless DMX / App Control",
        "7 Hours Battery Runtime",
        "Interchangeable Beam Angles",
      ],
      badge: "New",
      badgeColor: "#2ed573",
    },
    {
      id: 3,
      name: "4 Feet Light",
      category: "Compact LED",
      image: "/1.jpg",
      rating: 4.7,
      reviews: 203,
      features: [
        "RGB + Mint + Amber Color Engine (320x0.5W LEDs)",
        "IP65 Waterproof • Indoor / Outdoor",
        "Built-in Battery - up to 2h at Full White",
        "Wireless + 2.4 GHz Remote / Bluetooth App Control",
        "Selectable Dimming Curves & Multiple Splice Options",
      ],
      badge: "Popular",
      badgeColor: "#3742fa",
    },
    {
      id: 4,
      name: "EV Light",
      category: "Bi-Color LED",
      image: "/img2.png",
      rating: 4.6,
      reviews: 156,
      features: [
        "Full-LED High/Low Beam + Daytime Running Light (DRL)",
        "Adaptive Beam with Automatic Leveling & Cornering Assist",
        "IP67 Waterproof & Dustproof Housing",
        "Quick Warm-Up & Instant Brightness",
        "Variable Color Temperature (3000K-6500K)",
      ],
      badge: "Featured",
      badgeColor: "#ff9f43",
    },
  ];

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="section-header">
          <h2 className="product-section-title">Featured Products</h2>
          <p className="section-subtitle">
            Discover our award-winning lighting solutions trusted by
            professionals worldwide
          </p>
        </div>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div
                className="product-badge"
                style={{ backgroundColor: product.badgeColor }}
              >
                {product.badge}
              </div>

              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                  className={
                    product.id === 2
                      ? "special-evoke"
                      : product.id === 3
                      ? "product-image-cover"
                      : ""
                  }
                />

                <div className="product-overlay">
                  <button className="view-btn">View Details</button>
                </div>
              </div>

              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>

                <div className="product-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? "filled" : ""}
                    />
                  ))}
                  <span>
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                <div className="product-features">
                  <ul>
                    {product.features.map((feature, i) => (
                      <li key={i} className="product-feature-item">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="product-footer">
                  <div className="product-pricing">
                    <span className="product-price">{product.price}</span>
                    {product.originalPrice && (
                      <span className="original-price">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
