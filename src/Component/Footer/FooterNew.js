import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './FooterNew.css'; // Import your CSS file for styling

const FooterNew = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 border-top">
      <Container>
        <Row className="text-center text-md-start">
          <Col md={4} className="mb-4">
          <div className="footer-logo ">
          <img src="motilogo.png" alt="Motiraj Logo" />
        </div>

            <p className='footer-column'>
              <span className='footer-motitext'>Motiraj Power</span> is a Leading Manufacturer of Inverter Batteries , E-Rickshaw Batteries & Automotive Batteries, Inverters, RO Membrane, RO Water Purifier, Celing Fans.
            </p>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className="fw-bold">Company</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#about" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="/#contact" className="text-light text-decoration-none">Contact Us</a></li>
              <li><a href="#products" className="text-light text-decoration-none">Our Products</a></li>
              <li><a href="/#faqs" className="text-light text-decoration-none">FAQs Section</a></li>
              <li><a href="/#whychooseus" className="text-light text-decoration-none">WhyChooseUs</a></li>
            </ul>
          </Col>

          <Col md={4} className="mb-4 footer-contact ">
            <h5 className="fw-bold">Quick Contacts</h5>
            <p><FaPhone className="me-2 text-primary" /> (+91) 9050416041</p>
            <p><FaPhone className="me-2 text-primary" /> 1800-180-0111</p>
            <p><FaEnvelope className="me-2 text-danger" /> motirajpower@gmail.com</p>
            <p>
              <FaMapMarkerAlt className="me-2 text-warning" />
              Motiraj Power Private Limited,<br/> Motiraj power, palwal Road Mandkola, <br />
               Haryana, India ( Pincode : 121103 )
            </p>
          </Col>
        </Row>
        <p className="text-center">Designed by <a href="https://www.litostindia.in/" className="text-primary fw-semibold">@Litoust India</a></p>
      </Container>
    </footer>
  );
};

export default FooterNew;
