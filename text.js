import { useLocation, useNavigate, useParams } from "react-router-dom";

const ProductCategoriespage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  // Retrieve product info passed via state
  const { product } = location.state || { product: null };

  if (!product) {
    return (
      <div>
        <p>Product not found.</p>
        <button onClick={() => navigate("/")}>Back to Products</button>
      </div>
    );
  }

  return (
    <div className="product-page">
      <header className="product-header1">
        <button onClick={() => navigate("/")} className="back-button">
          Back
        </button>
      </header>

      <section className="product-section">
        <h1>{product.name}</h1>
        <img src={product.image} alt={product.name} />
        <p>Category: {product.category}</p>
        {/* you can replace this with your detailed layout */}
      </section>
    </div>
  );
};

export default ProductCategoriespage;
