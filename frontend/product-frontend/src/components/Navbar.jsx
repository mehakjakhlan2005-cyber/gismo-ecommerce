import { Link } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>🛒 Product Catalog</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/add">Add Product</Link>
      </div>

    </nav>
  );
}

export default Navbar;