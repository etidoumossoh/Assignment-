import { Navbar, Nav, Container } from "react-bootstrap";

function Navigation() {
return (
    <>
        <div className="bg-dark text-white text-center py-2">
        Free Standard Delivery
        </div>

        <Navbar bg="white" expand="lg">
        <Container>
            <Navbar.Brand className="fw-bold fs-2">
            ADIDAS
            </Navbar.Brand>

            <Navbar.Toggle />

            <Navbar.Collapse>
            <Nav className="mx-auto">
                <Nav.Link>Men</Nav.Link>
                <Nav.Link>Women</Nav.Link>
                <Nav.Link>Kids</Nav.Link>
                <Nav.Link>Shoes</Nav.Link>
                <Nav.Link>Sports</Nav.Link>
            </Nav>
            </Navbar.Collapse>
        </Container>
        </Navbar>
    </>
    );
}

export default Navigation;