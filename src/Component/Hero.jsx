import { Container, Button } from "react-bootstrap";

function Hero() {
  return (
    <div
      className="position-relative text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=2000')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "80vh",
      }}
    >
      <Container
        className="h-100 d-flex flex-column justify-content-center"
      >
        <div style={{ maxWidth: "500px" }}>
          <h1 className="display-1 fw-bold">
            FIND YOUR STYLE
          </h1>

          <p className="lead">
            Performance wear inspired by the world's greatest athletes.
          </p>

          <Button variant="light" className="me-3">
            Shop Men →
          </Button>

          <Button variant="outline-light">
            Shop Women →
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default Hero;