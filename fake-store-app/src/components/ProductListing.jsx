import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function ProductListing() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
            .then(response => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div className="container mt-4">
            <h2>Products</h2>
            <div className="row">
                {products.map(product => (
                    <div key={product.id} className="col-md-4 mb-4">
                         <img src={product.image} alt={product.title} className="img-fluid" />
                         <h5>{product.title}</h5>
                         <p>${product.price}</p>
                        <Link to={`/product/${product.id}`}>
                            <button className="btn btn-primary">View Details</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductListing;