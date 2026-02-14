import React from "react";
import { Container, Form, Button, Card } from "react-bootstrap";

function SignupPage() {
  return (
    <Container className="py-5 d-flex justify-content-center">
      <Card className="p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Request Demo</h3>

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="Enter email" />
          </Form.Group>

          <Button variant="primary" className="w-100">
            Submit
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default SignupPage;
