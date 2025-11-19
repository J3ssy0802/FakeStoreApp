import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Container from 'react-bootstrap/Container';
import ListGroup from 'react-bootstrap/ListGroup';
import Spinner from 'react-bootstrap/Spinner';
import { Link } from 'react-router-dom';
import DeleteProduct from './DeleteProduct';

function ProductDetails() {
    const { id } = useParams();
    const [productTitle, setProductTitle] = useState('');
    const [productImage, setProductImage] = useState('');
    const [productDescription, setProductDescription] = useState('');
    const [productCategory, setProductCategory] = useState('');
    const [productPrice, setProductPrice] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const handleShowDelete = () => setShowDeleteModal(true);
    const handleCloseDelete = () => setShowDeleteModal(false);

    useEffect(() => {

        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProductTitle(response.data.title);
                setProductImage(response.data.image);
                setProductDescription(response.data.description);
                setProductCategory(response.data.category);
                setProductPrice(response.data.price);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <h3>
                <Spinner animation="border" variant="info" style={{ marginRight: '15px' }} role="status"/>
                    Loading...
                </h3>
            </Container>
        );
    }
    if (error) return <p>Error: {error}</p>;

    return (
        <Container className="mt-4">
            <h2>{productTitle}</h2>
            <img
                src={productImage}
                alt={productTitle}
                className="img-fluid mb-4"
                width="400"
                height="400"
                loading="lazy"
            />
            <ListGroup>
                <ListGroup.Item><strong>Description:</strong> {productDescription}</ListGroup.Item>
                <ListGroup.Item><strong>Category:</strong> {productCategory}</ListGroup.Item>
                <ListGroup.Item><strong>Price:</strong> ${productPrice}</ListGroup.Item>
            </ListGroup>
            <button className="btn btn-primary mt-4">Add to Cart</button>
            <Link to={`/edit-product/${id}`}>
            <button className="btn btn-secondary mt-4 ms-2">Edit Product</button>
            </Link>
            <button className="btn btn-danger mt-4 ms-2" onClick={handleShowDelete}>Delete Product</button>

            <DeleteProduct 
                productId={id} 
                productTitle={productTitle}
                show={showDeleteModal} 
                handleClose={handleCloseDelete} 
            />
        </Container>
    );
}

export default ProductDetails;
