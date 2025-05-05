import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa"; // Import phone & email icons
import "./Navbar.css"; // Import custom styles

const NavbarNew = () => {
  return (
    <nav className="navbar navbar-expand-lg fixed-top navbar-dark bg-dark text-light">
      <div className="container d-flex align-items-center justify-content-between">
        
        {/* Logo (Left Side) */}
        <a className="navbar-brand" id="mobilenav" href="/">
          <img 
            src="/logo.jpeg" // Ensure logo is in 'public' folder
            alt="Gau Bliss Logo"
            height="120"
            style={{paddingLeft:"120px", paddingTop:"20px"}}
            className="logo_header"
          />
        </a>

        {/* Navbar Toggler for Mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#mobileNav"
          aria-controls="mobileNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links (Centered in Web View, Offcanvas in Mobile) */}
        <div className="offcanvas offcanvas-end bg-dark" id="mobileNav" tabIndex="-1" style={{ width: "60%" }} aria-labelledby="mobileNavLabel">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title text-light  text-justify-center">Menu</h5>
            <button type="button" className="btn-close bg-light" data-bs-dismiss="offcanvas"></button>
          </div>
          <div className="offcanvas-body w-55%">
            <ul className="navbar-nav mx-auto nav-links navlink-bg "> {/* Apply custom class */}
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About Us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#product">Product</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#whychooseus">WhyChooseUs</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Phone Number & Email (Right Side) */}
        <div className="d-none d-lg-flex align-items-center">
          <FaPhoneAlt className=" me-2 navlinkinfo" />
          <a href="tel:+919811145511" className="text-light navlinkinfo fw-bold text-decoration-none me-4">
            +91 9811145511
          </a>

          <FaEnvelope className="me-2 navlinkinfo" />
          <a href="mailto:contact@gaubliiss.com" className="text-light navlinkinfo fw-bold text-decoration-none">
            contact@gaubliiss.com
          </a>
        </div>
      </div>
    </nav>
  );
};

export default NavbarNew;
