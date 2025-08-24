import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import "../Styles/Navmain.css";

function Navmain() {
  return (
    <Navbar bg="white" expand="lg" className="py-3">
      <Container>
        {/* Gradient Logo */}
        <Navbar.Brand href="/" className="logo-text">
          blogger.
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-4 nav-links">
            <Nav.Link href="/create">Create Post</Nav.Link>
            <Nav.Link href="/myposts">My Posts</Nav.Link>
            <Nav.Link href="/login">Logout</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navmain;
