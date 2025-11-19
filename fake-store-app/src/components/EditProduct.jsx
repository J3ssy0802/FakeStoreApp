import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Spinner from 'react-bootstrap/Spinner';
import axios from 'axios';

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        price: '',
        description: '',
        category: '',
        image: ''
    });

    const [loading, setLoading] = useState(true);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState(null);
    const [validated, setValidated] = useState(false);

    // Fetch existing product data
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                const product = response.data;
                setFormData({
                    title: product.title,
                    price: product.price,
                    description: product.description,
                    category: product.category,
                    image: product.image
                });
                setLoading(false);
            } catch (err) {
                setError(`Error loading product: ${err.message}`);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = e.currentTarget;
        if (form.checkValidity() === false) {
            e.stopPropagation();
        } else {
            try {
                const response = await axios.put(`https://fakestoreapi.com/products/${id}`, formData);
                console.log(response.data);
                setSubmitted(true);
                setError(null);

            } catch (err) {
                setError(`Error updating the product. Please try again: ${err.message}`);
                setSubmitted(false);
            }
        }
        setValidated(true);
    };

    if (loading) {
        return (
            <Container className="mt-4 text-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
                <p>Loading product data...</p>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <Row className="mb-4">
                <Col>
                    <h2 className="mb-3">Edit Product</h2>
                </Col>
            </Row>

            {submitted && (
                <Alert variant="success" dismissible onClose={() => setSubmitted(false)}>
                    Product "{formData.title}" updated successfully!
                </Alert>
            )}
            {error && (
                <Alert variant="danger" dismissible onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            <Form onSubmit={handleSubmit} noValidate validated={validated}>
                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="formTitle" className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter product title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                            <Form.Control.Feedback type="invalid">
                                Please provide a product title.
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Col>

                    <Col md={6}>
                        <Form.Group controlId="formPrice" className="mb-3">
                            <Form.Label>Price</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Enter product price"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                required
                            />
                            <Form.Control.Feedback type="invalid">
                                Please provide a product price.
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col>
                        <FloatingLabel controlId="formDescription" label="Description" className="mb-3">
                            <Form.Control
                                as="textarea"
                                placeholder="Enter product description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                style={{ height: '100px' }}
                                required
                            />
                            <Form.Control.Feedback type="invalid">
                                Please provide a product description.
                            </Form.Control.Feedback>
                        </FloatingLabel>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col>
                        <FloatingLabel controlId="formCategory" label="Category" className="mb-3">
                            <Form.Control
                                type="text"
                                placeholder="Enter product category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            />
                            <Form.Control.Feedback type="invalid">
                                Please provide a product category.
                            </Form.Control.Feedback>
                        </FloatingLabel>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col>
                        <Form.Group controlId="formImage" className="mb-3">
                            <Form.Label>Image URL</Form.Label>
                            <Form.Control
                                type="url"
                                placeholder="Enter product image URL"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                required
                            />
                            <Form.Control.Feedback type="invalid">
                                Please provide a product image URL.
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Button variant="primary" type="submit" className="me-2">
                            Update Product
                        </Button>
                        <Button variant="secondary" onClick={() => navigate(`/product/${id}`)}>
                            Cancel
                        </Button>
                    </Col>
                </Row>
            </Form>
        </Container>
    );
};

export default EditProduct;
