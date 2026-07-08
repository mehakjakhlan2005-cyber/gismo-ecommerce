import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/ProductService";
import "../css/Form.css";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState({});

    useEffect(() => {

        loadProduct();

    }, []);

    const loadProduct = async () => {

        try {

            const response = await getProductById(id);

            setProduct(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="form-container">

            <h1>Product Details</h1>

            <img
                src={product.imageUrl}
                alt={product.name}
                className="detail-image"
            />

            <h2>{product.name}</h2>

            <p>{product.description}</p>

            <h3>₹ {product.price}</h3>

            <p><strong>Category :</strong> {product.category}</p>

            <p><strong>Stock :</strong> {product.stock}</p>

            <Link to="/">
                <button>Back</button>
            </Link>

        </div>

    );

}

export default ProductDetails;