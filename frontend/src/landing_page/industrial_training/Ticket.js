import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function Ticket() {
  const features = [
    {
      title: "Portals Id’s Creation",
      desc: "Portals Id’s Creation (Upwork, Freelancer, Guru, PPH etc.)",
      img: "/media/freelancer.png",
    },
    {
      title: "Proposal Writing",
      desc: "Professional proposal writing as per Job requirements.",
      img: "/media/contract.png",
    },
    {
      title: "Clients Dealing",
      desc: "Clients dealing approach & Client Relationship management.",
      img: "/media/report.png",
    },
    {
      title: "Timeline And Budget",
      desc: "Timeline and Budget estimation as per Project Requirements.",
      img: "/media/budget.png",
    },
    {
      title: "Project Hiring",
      desc: "Project Hiring & Project Management as per business needs.",
      img: "/media/handshake.png",
    },
    {
      title: "Testing",
      desc: "Testing",
      img: "/media/search-1.png",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="g-4">
          {features.map((item, index) => (
            <Col key={index} md={4} sm={6}>
              <Card className="h-100 text-center shadow-sm border-0 p-4">
                <div className="mb-3">
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{ width: "80px" }}
                  />
                </div>
                <Card.Body>
                  <Card.Title className="fw-bold">
                    {item.title}
                  </Card.Title>
                  <Card.Text className="text-muted">
                    {item.desc}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Ticket;
