import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaEnvelope, FaPhone } from "react-icons/fa6";
import "./AppNavbar.css";

const AppNavbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar expand="lg" variant="light" sticky="top" 
    className={`navbar-background ${scrolled ? "scrolled" : ""}`}
    >
      <Container className="align-items-center">
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img src="/motilogo1.png" alt="Logo" height="100" className="me-2" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
        <Nav className="me-auto mx-auto gap-3 text-center">
        <Nav.Link href="/">Home</Nav.Link>
        <Nav.Link href="/#about">About</Nav.Link>
        <Nav.Link href="/#products">Our Product</Nav.Link>
        <Nav.Link href="/#contact">Contact Us</Nav.Link>
      </Nav>

      <Nav className="ms-auto d-none d-lg-flex align-items-center gap-3">
        <Nav.Link href="tel:18001800111">
          <FaPhone className="me-1" />+91 1800-180-0111
        </Nav.Link>
        <Nav.Link href="mailto:motirajpower@gmail.com">
          <FaEnvelope className="me-1" />motirajpower@gmail.com
        </Nav.Link>
      </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
