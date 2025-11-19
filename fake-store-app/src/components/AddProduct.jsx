import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import FormModal from './FormModal';
import axios from 'axios';

const AddProduct = () => {

    const [formData, setFormData] = useState({
        title: '',
        price: '',
        description: '',
        category: '',
        image: ''
    });

    const [submitted, setSubmitted] = useState(false);
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const handleCloseModal = () => setShowModal(false);
    const [validated, setValidated] = useState(false);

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
                const response = await axios.post('https://fakestoreapi.com/products', formData);
                console.log(response.data);
                setProduct(response.data);
                setSubmitted(true);
                setShowModal(true);
                setError(null);
            } catch (err) {
                setError(`Error submitting the form. Please try again: ${err.message}`);
                setSubmitted(false);
            }
        }
        setValidated(true);

    };

    return (
        <Container className="mt-4">
            <h2>Add New Product</h2>
            <FormModal product={product} submitted={submitted} show={showModal} handleClose={handleCloseModal} />

            {submitted && <Alert variant="success" dismissible>Product {product.title} added successfully!</Alert>}
            {error && <Alert variant="danger" dismissible>{error}</Alert>}

            <Form onSubmit={handleSubmit} noValidate validated={validated}>
                <Row className="mb-3">
                    <Col md="6">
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
                            <Form.Control.Feedback type="invalid">Please provide a product title.</Form.Control.Feedback>
                        </Form.Group>
                    </Col>

                    <Col md="6">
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
                            <Form.Control.Feedback type="invalid">Please provide a product price.</Form.Control.Feedback>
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
                                required
                            />
                            <Form.Control.Feedback type="invalid">Please provide a product description.</Form.Control.Feedback>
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
                            <Form.Control.Feedback type="invalid">Please provide a product category.</Form.Control.Feedback>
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
                            <Form.Control.Feedback type="invalid">Please provide a product image URL.</Form.Control.Feedback>
                        </Form.Group>
                    </Col>
                </Row>

                <Button variant="primary" type="submit">
                    Add Product
                </Button>
            </Form>
        </Container>
    );
}

export default AddProduct;