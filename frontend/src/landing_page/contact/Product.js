import React from "react";
import { Container, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";


function Product() {
  return (
    <section className="service-section py-5">
      <Container className="text-center">
        <h2 className="mb-4 fw-bold">
          What Service You Required?
        </h2>

        <div className="d-flex justify-content-center gap-4 flex-wrap">
          <Button className="service-btn">
            ONLINE COACHING
          </Button>

          <Button className="service-btn">
            WEB DEVELOPMENT
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default Product;
