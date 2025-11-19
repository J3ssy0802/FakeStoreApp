import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

const FormModal = ({ product, submitted, showModal, handleCloseModal }) => {

    return (
        <>
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>Product Added!</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {submitted && 
                        <>
                            <p>Nice job!  Here is the information returned from the API</p>
                            <p><strong>Title:</strong> {product.title}</p>
                            <p><strong>Price:</strong> ${product.price}</p>
                            <p><strong>Description:</strong> {product.description}</p>
                            <p><strong>Category:</strong> {product.category}</p>
                            <img src={product.image} alt={product.title} style={{ width: '100px', height: 'auto' }} />
                        </>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseModal}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default FormModal;