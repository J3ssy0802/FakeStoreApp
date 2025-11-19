import { Link } from 'react-router-dom';
import { Container, Button, Row, Col, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
    return (
        <Container fluid className="mt-5 px-3 px-md-5">
            <Row className="justify-content-center">
                <Col xs={12} md={10} lg={8}>
                    <Card className="text-center shadow-lg border-0">
                        <Card.Body className="py-5">
                            <h1 className="display-4 mb-4">Welcome to Our Store</h1>
                            <p className="lead mb-4">Discover our amazing products</p>
                            <Row className="justify-content-center">
                                <Col xs={12} sm={6} md={4} className="mb-3 mb-sm-0">
                                    <Link to="/products" className="text-decoration-none">
                                        <Button variant="primary" size="lg" className="w-100">
                                            View Products
                                        </Button>
                                    </Link>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            
            <Row className="mt-5 g-4">
                <Col xs={12} sm={6} lg={4}>
                    <Card className="h-100 text-center shadow-sm">
                        <Card.Body>
                            <Card.Title className="h4">Browse Products</Card.Title>
                            <Card.Text>
                                Explore our wide selection of quality products across various categories.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xs={12} sm={6} lg={4}>
                    <Card className="h-100 text-center shadow-sm">
                        <Card.Body>
                            <Card.Title className="h4">Easy Management</Card.Title>
                            <Card.Text>
                                Add, edit, and delete products with our intuitive interface.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                <Col xs={12} sm={12} lg={4}>
                    <Card className="h-100 text-center shadow-sm">
                        <Card.Body>
                            <Card.Title className="h4">Secure & Fast</Card.Title>
                            <Card.Text>
                                Experience seamless shopping with our reliable platform.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Home;