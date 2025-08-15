import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';

export const NavBar = () => {
  return (
    <Navbar expand="lg" bg="dark" variant="dark" sticky="top" style={{ height: 'var(--nav-height, 56px)' }}>
      <Container>
        <Navbar.Brand href="#home">Patrick Lu | Portfolio</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#experience">Experience</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};