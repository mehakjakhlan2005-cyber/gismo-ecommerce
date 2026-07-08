import { Link, useNavigate } from "react-router-dom";
import { deleteProduct } from "../services/ProductService";
import "../css/ProductCard.css";

function ProductCard({ product }) {

    const navigate = useNavigate();

    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {

            await deleteProduct(product.id);

            alert("Product Deleted Successfully");

            navigate(0);

        } catch (error) {

            console.log(error);

            alert("Failed to delete product");

        }

    };

    return (

        <div className="card">

            <img
                src={product.imageUrl}
                alt={product.name}
                className="product-image"
            />

            <h2>{product.name}</h2>

            <p>{product.description}</p>

            <h3>₹ {product.price}</h3>

            <p>
                <strong>Category:</strong> {product.category}
            </p>

            <p>
                <strong>Stock:</strong> {product.stock}
            </p>

            <div className="btn-group">

                <Link to={`/product/${product.id}`}>
                    <button>View</button>
                </Link>

                <Link to={`/edit/${product.id}`}>
                    <button>Edit</button>
                </Link>

                <button onClick={handleDelete}>
                    Delete
                </button>

            </div>

        </div>

    );

}

export default ProductCard;