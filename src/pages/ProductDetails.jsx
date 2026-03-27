import { Link, useNavigate, useParams } from "react-router-dom";
import { products } from "../data";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div>
        <h3>Product not found</h3>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div>
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
      <p>{product.description}</p>

      <button onClick={() => navigate(-1)}>Back to Products</button>
    </div>
  );
}

export default ProductDetails;