import { Accordion, Container } from "react-bootstrap";

function FAQs() {
  return (
    <Container className="my-5">
      <h2 className="mb-4">FAQs</h2>

      <Accordion>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            Do you offer free delivery?
          </Accordion.Header>
          <Accordion.Body>
            Yes, free delivery is available on selected orders.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1">
          <Accordion.Header>
            Can I return an item?
          </Accordion.Header>
          <Accordion.Body>
            Yes, items can be returned within 30 days.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2">
          <Accordion.Header>
            Do you sell trainers and sportswear?
          </Accordion.Header>
          <Accordion.Body>
            Yes, we offer trainers, clothing and accessories.
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </Container>
  );
}

export default FAQs;