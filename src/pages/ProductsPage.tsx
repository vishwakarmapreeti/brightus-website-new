import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import './ProductPage.css';
import { useNavigate } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
}

function Products() {


    const navigate = useNavigate();

  const handleMoreClick = (product: Product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };


  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const categories = [
    { name: 'All', label: 'All' },
    { name: 'Pixel Mate Light', label: 'Pixel Mate Light' },
    { name: 'Pixel Tube', label: 'Pixel Tube' },
    { name: 'GEM', label: 'GEM' },
    { name: 'Wash and Uplight', label: 'Wash and Uplight' },
    { name: 'Accessories', label: 'Accessories' }
  ];

  const products: Product[] = [
    {
      id: 1,
      name: 'Evoke 600C',
      category: 'Wash and Uplight',
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      name: 'Evoke 150C',
      category: 'Wash and Uplight',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      name: 'Evoke 5000B',
      category: 'Wash and Uplight',
      image: 'https://images.unsplash.com/photo-1524635962361-d7f8ae9c79b1?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      name: 'Evoke 2400B',
      category: 'Wash and Uplight',
      image: 'https://images.unsplash.com/photo-1598986646512-9330bcc4c0dc?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      name: 'Evoke 1200B',
      category: 'Wash and Uplight',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop'
    },
    {
      id: 6,
      name: 'Evoke 900C',
      category: 'Wash and Uplight',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop'
    },
    {
      id: 7,
      name: 'Pixel Tube 2 Feet',
      category: 'Pixel Tube',
      image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&h=600&fit=crop'
    },
    {
      id: 8,
      name: 'Pixel Tube 4 Feet',
      category: 'Pixel Tube',
      image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&h=600&fit=crop'
    },

     {
      id: 9,
      name: 'Pixel Tube 8 Feet',
      category: 'Pixel Tube',
      image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&h=600&fit=crop'
    },
    {
      id: 10,
      name: 'TK-300',
      category: 'GEM',
      image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&h=600&fit=crop'
    },
    {
      id: 11,
      name: 'Nebula 300C',
      category: 'Pixel Mate Light',
      image: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=800&h=600&fit=crop'
    },
    {
      id: 12,
      name: 'Control Unit Pro',
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop'
    },
    {
      id: 13,
      name: 'Battery Pack V2',
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop'
    }
  ];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="app">
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">Professional Lighting Solutions</div>
          <h1 className="hero-title">
            Illuminate Your
            <span className="gradient-text"> Vision</span>
          </h1>
          <p className="product-hero-description">
            Cutting-edge LED technology designed for filmmakers, photographers, and content creators
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Explore Products</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
      </section>

      <section className="products-section-with-sidebar">
        <div className="sidebar">
          <nav className="sidebar-nav">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={`sidebar-item ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                {cat.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="products-main-content">
          <div className="products-grid1">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="product-card1"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} className="product-image1" />
                </div>
                <div className="productPage-info">
                  <h3 className="product-name1">{product.name}</h3>
                  <button className="more-btn" onClick={()=>handleMoreClick(product)}>
                    More <ChevronRight className="more-icon" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    
    </div>
  );
}

export default Products;
