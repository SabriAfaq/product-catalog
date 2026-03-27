import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink to="/" style={({ isActive }) => ({ color: isActive ? "red" : "black", marginRight: "10px" })}>
        Home
      </NavLink>

      <NavLink to="/products" style={({ isActive }) => ({ color: isActive ? "red" : "black" })}>
        Products
      </NavLink>
    </nav>
  );
}

export default Navbar;