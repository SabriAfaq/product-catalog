import { Outlet } from "react-router-dom";

function ProductsLayout() {
  return (
    <div>
      <h2>Products</h2>
      <p>Browse our product catalog</p>

      <Outlet />
    </div>
  );
}

export default ProductsLayout;