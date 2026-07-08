import { useEffect, useState } from "react";
import {
  getAllProducts,
  searchProducts,
  getProductsByCategory,
} from "../services/ProductService";

import ProductCard from "../components/ProductCard";
import "../css/Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  // Load all products
  const loadProducts = async () => {
    try {
      const response = await getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Search products
  const handleSearch = async () => {
    if (keyword.trim() === "") {
      loadProducts();
      return;
    }

    try {
      const response = await searchProducts(keyword);
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Category Filter
  const handleCategory = async (value) => {
    setCategory(value);

    if (value === "") {
      loadProducts();
      return;
    }

    try {
      const response = await getProductsByCategory(value);
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      <h1 className="title">🛒 Product Catalog</h1>

      {/* Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search Product..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Category Dropdown */}
      <div className="category-box">

        <select
          value={category}
          onChange={(e) => handleCategory(e.target.value)}
        >

          <option value="">All Categories</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Laptops">Laptops</option>
          <option value="Electronics">Electronics</option>

        </select>

      </div>

      {/* Product Cards */}
      <div className="container">

        {products.length > 0 ? (

          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))

        ) : (

          <h2>No Products Found</h2>

        )}

      </div>

    </div>
  );
}

export default Home;