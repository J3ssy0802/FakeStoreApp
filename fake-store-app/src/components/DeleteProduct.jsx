import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import axios from 'axios';

const DeleteProduct = ({ productId, productTitle, show, handleClose }) => {
    const navigate = useNavigate();
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState(null);

    const handleDelete = async () => {
        setDeleting(true);
        setError(null);

        try {
            await axios.delete(`https://fakestoreapi.com/products/${productId}`);
            console.log(`Product ${productId} deleted successfully`);
            
            // Close modal and redirect to product listing
            handleClose();
            navigate('/products');
        } catch (err) {
            setError(`Error deleting product: ${err.message}`);
            setDeleting(false);
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Confirm Deletion</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {error && (
                    <Alert variant="danger" dismissible onClose={() => setError(null)}>
                        {error}
                    </Alert>
                )}
                <p>Are you sure you want to delete this product?</p>
                {productTitle && (
                    <p className="text-muted">
                        <strong>Product:</strong> {productTitle}
                    </p>
                )}
                <p className="text-danger">
                    <small>This action cannot be undone.</small>
                </p>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose} disabled={deleting}>
                    Cancel
                </Button>
                <Button variant="danger" onClick={handleDelete} disabled={deleting}>
                    {deleting ? (
                        <>
                            <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                                className="me-2"
                            />
                            Deleting...
                        </>
                    ) : (
                        'Delete Product'
                    )}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default DeleteProduct;
