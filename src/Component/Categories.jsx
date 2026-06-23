import { Container, Row, Col, Card } from "react-bootstrap";

function Categories() {
return (
    <Container className="my-5">
        <h2 className="mb-4">Find Your Team</h2>

        <Row className="g-4">
            <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
                <Card.Img
                    variant="top"
                    src="https://images.unsplash.com/photo-1691067951700-138ca8f4841f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fGFkaWRhc3xlbnwwfHwwfHx8MA%3D%3D"
                    style={{ height: "450px", objectFit: "cover" }}
                />
                <Card.Body>
                    <Card.Title className="fw-bold">
                        Shoes
                    </Card.Title>
                </Card.Body>
            </Card>
        </Col>

        <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
                <Card.Img
                    variant="top"
                    src="https://images.unsplash.com/photo-1523398002811-999ca8dec234"
                    style={{ height: "450px", objectFit: "cover" }}
                />
                <Card.Body>
                    <Card.Title className="fw-bold">
                        Sportswear
                    </Card.Title>
                </Card.Body>
            </Card>
        </Col>
        <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
                <Card.Img
                    variant="top"
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b"
                    style={{ height: "450px", objectFit: "cover" }}
                />
                <Card.Body>
                    <Card.Title className="fw-bold">
                        Accessories
                    </Card.Title>
                </Card.Body>
            </Card>
        </Col>
    </Row>
</Container>

);
}

export default Categories;