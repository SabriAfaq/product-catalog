import { Link } from "react-router-dom";
import { products } from "../data";

function ProductsList() {
  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>
          <h4>{p.name}</h4>
          <p>${p.price}</p>
          <Link to={`/products/${p.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default ProductsList;