import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/login/", {
        username: email,
        password,
      });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      navigate("/main");
    } catch {
      alert("Invalid credentials");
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
            Blogger helps you connect and share with the people in your life.
          </p>
        </Col>

        {/* Right side login box */}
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
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Username"
                  size="lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ borderRadius: "12px" }}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control
                  type="password"
                  placeholder="Password"
                  size="lg"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ borderRadius: "12px" }}
                />
              </Form.Group>
              <Button
                variant="primary"
                size="lg"
                className="w-100 mb-3"
                type="submit"
                style={{
                  borderRadius: "12px",
                  backgroundColor: "#1877f2",
                  border: "none",
                  fontWeight: "bold",
                }}
              >
                Log in
              </Button>
              <div className="text-center mb-3">
                <a href="/" style={{ textDecoration: "none", fontSize: "14px" }}>
                  Forgotten password?
                </a>
              </div>
              <hr />
              <div className="d-flex justify-content-center">
                <Button
                  variant="success"
                  size="lg"
                  style={{
                    borderRadius: "12px",
                    fontWeight: "bold",
                    backgroundColor: "#42b72a",
                    border: "none",
                  }}
                  onClick={() => navigate("/sign")}
                >
                  Create new account
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
