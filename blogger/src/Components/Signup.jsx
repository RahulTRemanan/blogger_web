import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/register/", {
        username: name,
        email,
        password,
      });
      alert("Registered successfully!");
      navigate("/login");
    } catch {
      alert("Failed to register");
    }
  };

  return (
    <Container
      fluid
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
      }}
    >
      <Row className="w-100 align-items-center">
        {/* Left side text */}
        <Col md={6} className="text-white px-5 text-md-start text-center mb-5 mb-md-0">
          <h1 style={{ fontSize: "64px", fontWeight: "bold" }}>blogger.</h1>
          <p style={{ fontSize: "20px", maxWidth: "400px" }}>
            Join Blogger today and start sharing your thoughts with the world.
          </p>
        </Col>

        {/* Right side signup box */}
        <Col md={4} className="d-flex justify-content-center">
          <Card
            className="p-4 shadow"
            style={{
              borderRadius: "20px",
              background: "rgba(255, 255, 255, 0.95)",
              border: "none",
              minWidth: "350px",
            }}
          >
            <h2 className="fw-bold text-center mt-2">Create a new account</h2>
            <p className="text-center">It's quick and easy.</p>
            <hr />
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Control
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={{ borderRadius: "12px" }}
                  size="lg"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ borderRadius: "12px" }}
                  size="lg"
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Control
                  type="password"
                  placeholder="New password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ borderRadius: "12px" }}
                  size="lg"
                />
              </Form.Group>
              <Button
                variant="success"
                size="lg"
                className="w-100 mb-3"
                type="submit"
                style={{
                  borderRadius: "12px",
                  fontWeight: "bold",
                  backgroundColor: "#42b72a",
                  border: "none",
                }}
              >
                Create Account
              </Button>
              <div className="text-center">
                <Button
                  variant="light"
                  className="fw-bold"
                  style={{
                    borderRadius: "12px",
                    border: "1px solid #ccc",
                  }}
                  onClick={() => navigate("/login")}
                >
                  Already have an account? Log in
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
