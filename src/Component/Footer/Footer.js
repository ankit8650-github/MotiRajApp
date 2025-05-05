import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css'; // Import your CSS file for styling

const Footer = () => {
  return (
    <footer className="bg-footer text-dark pt-5 pb-3 border-top">
      <Container>
        <Row className="text-center text-md-start">
          <Col md={4} className="mb-4">
          <div className="footer-logo ">
          <img src="logo.png" alt="JP Enterprise" />
        </div>

            <p className='footer-column'>
              <span className='footer-motitext'>Motiraj Power</span> is a Leading Manufacturer of Inverter Batteries , E-Rickshaw Batteries & Automotive Batteries, Inverters, RO Membrane, RO Water Purifier, Celing Fans.
            </p>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className="fw-bold">Company</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-dark text-decoration-none">Home</a></li>
              <li><a href="#" className="text-dark text-decoration-none">About Us</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Contact Us</a></li>
              <li><a href="#" className="text-dark text-decoration-none">Our Services</a></li>
              <li><a href="#" className="text-dark text-decoration-none">We Work With</a></li>
            </ul>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className="fw-bold">Quick Contacts</h5>
            <p><FaPhone className="me-2" /> (+91) 9050416041</p>
            <p><FaEnvelope className="me-2" /> motirajpower@gmail.com</p>
            <p>
              <FaMapMarkerAlt className="me-2" />
              Motiraj Power Private Limited,<br/> Motiraj power, palwal Road Mandkola, <br />
               Haryana, India ( Pincode : 121103 )
            </p>
          </Col>
        </Row>
        <p className="text-center">Designed by <a href="#" className="text-primary fw-semibold">@Litost India</a></p>
      </Container>
    </footer>
  );
};

export default Footer;
