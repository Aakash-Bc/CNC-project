import React, { useState } from 'react';
import { Navbar, Nav, Container, ButtonGroup, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDepartment } from '../contexts/DepartmentContext';
import './Header.css';

function Header() {
  const [expanded, setExpanded] = useState(false);
  const { department, handleDepartmentChange } = useDepartment();

  return (
    <Navbar expand="lg" sticky="top" className="shadow-sm custom-navbar-bg" expanded={expanded} onToggle={setExpanded}>
      <Container fluid>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          <span className="text-primary">CNC</span> Consultant
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" onClick={() => { window.scrollTo(0, 0); setExpanded(false); }}>Home</Nav.Link>
            <Nav.Link as={Link} to="/about" onClick={() => { window.scrollTo(0, 0); setExpanded(false); }}>About Us</Nav.Link>
            <Nav.Link as={Link} to="/services" onClick={() => { window.scrollTo(0, 0); setExpanded(false); }}>Services</Nav.Link>
            <Nav.Link as={Link} to="/projects" onClick={() => { window.scrollTo(0, 0); setExpanded(false); }}>Projects</Nav.Link>
            <Nav.Link as={Link} to="/blog" onClick={() => { window.scrollTo(0, 0); setExpanded(false); }}>Blog</Nav.Link>
            <Nav.Link as={Link} to="/contact" onClick={() => { window.scrollTo(0, 0); setExpanded(false); }}>Contact Us</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
