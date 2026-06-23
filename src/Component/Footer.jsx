import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-white py-5 mt-5">
      <Container>
        <Row>
          <Col md={4}>
            <h3>ADIDAS</h3>
            <p>Performance. Streetwear. Everyday movement.</p>
          </Col>

          <Col md={4}>
            <h5>Company</h5>
            <p>About</p>
            <p>Careers</p>
            <p>Contact</p>
          </Col>

          <Col md={4}>
            <h5>Support</h5>
            <p>Returns</p>
            <p>Delivery</p>
            <p>Help Centre</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;