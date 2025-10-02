import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCategories.css';

const ProductCategories: React.FC = () => {
  const navigate = useNavigate();
  
  const categories = [
    {
      id: 1,
      name: "Studio Lights",
      productCount: "12+ Products",
      image: "https://images.pexels.com/photos/7991632/pexels-photo-7991632.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      description: "Professional studio lighting solutions for photography and videography"
    },
    {
      id: 2,
      name: "Portable Lights",
      productCount: "8+ Products", 
      image: "https://images.pexels.com/photos/7991466/pexels-photo-7991466.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      description: "Compact and portable lighting for on-the-go professionals"
    },
    {
      id: 3,
      name: "LED Panels",
      productCount: "15+ Products",
      image: "https://images.pexels.com/photos/7991455/pexels-photo-7991455.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      description: "High-quality LED panels for consistent and reliable lighting"
    },
    {
      id: 4,
      name: "Accessories",
      productCount: "20+ Products",
      image: "https://images.pexels.com/photos/7991610/pexels-photo-7991610.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      description: "Essential accessories to complete your lighting setup"
    }
  ];

  const handleCategoryClick = (categoryId: number, categoryName: string) => {
    navigate(`/product/${categoryId}`, { 
      state: { 
        categoryName,
        categoryId 
      }
    });
  };

  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Product Categories</h2>
          <p className="section-subtitle">
            Explore our comprehensive range of professional lighting equipment
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div 
              key={category.id} 
              className="category-card"
              onClick={() => handleCategoryClick(category.id, category.name)}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                <div 
                  className="category-overlay"
                  style={{ background: category.gradient }}
                ></div>
              </div>
              
              <div className="category-content">
                <div className="category-info">
                  <span className="product-count">{category.productCount}</span>
                  <h3 className="category-name">{category.name}</h3>
                  <p className="category-description">{category.description}</p>
                </div>
                
                <button className="explore-btn">
                  Explore Category
                  <span className="arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;