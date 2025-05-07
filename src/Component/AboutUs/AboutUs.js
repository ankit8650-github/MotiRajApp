import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <section className="about-section-dark py-5" id="about">
      <div className="container">
        <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-6 mb-4 mb-lg-0 order-2 order-lg-1">

            <h2 className="fw-bold text-uppercase">
              <span className="motirajtext">Motiraj</span> Power Pvt Ltd
            </h2>
            <div className="custom-divider"></div>
            <p className="text-light-custom text-justify">
              At <strong>Motiraj Power Pvt. Ltd.</strong>, we are proud to be a leading manufacturer of{" "}
              <strong>Inverter Batteries, E-Rickshaw Batteries, Automotive Batteries</strong>, along with{" "}
              <strong>Inverters, RO Membranes, RO Water Purifiers</strong> and <strong>Ceiling Fans</strong>.
              <br /><br />
              We provide <strong>high-quality, durable batteries</strong> at <strong>competitive prices</strong>, serving customers across India.
              We focus on innovation, reliability, and sustainability in every product we create.
              Our commitment is to power your world with efficiency and trust.
              <br /><br />
              Join us in energizing lives across the country with <strong>trusted performance</strong> and <strong>affordable energy solutions</strong>.
            </p>
            <a href="/#contact" className="btn btn-gold mt-3 about-button">
              Contact Us
            </a>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 col-md order-1 order-lg-2">

            <img src="/assets/motirajabout.jpeg" alt="Motiraj Power" className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
