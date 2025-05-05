import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <div id='contact' className="contact-section d-flex align-items-center text-white">
      <div className="container d-flex flex-wrap justify-content-between">

        <div className="form-card bg-white text-dark p-4 rounded shadow col-lg-4 col-md-5 col-12 mt-4 mt-md-0">
          <h5 className="mb-3 fw-semibold">Get In Touch With Us</h5>
          <form>
          <input type="text" placeholder="Name" className="form-control mb-3" />
          <input type="text" placeholder="Mobile No." className="form-control mb-3" />

          <select className="form-control mb-3" required>
            <option value=""> Select Product Category </option>
            <option value="Automotive Batteries">Automotive Batteries</option>
            <option value="Inverters">Inverters</option>
            <option value="E-Rickshaw Batteries">E-Rickshaw Batteries</option>
            <option value="RO Membrane">RO Membrane</option>
            <option value="RO Water Purifier">RO Water Purifier</option>
            <option value="Ceiling Fans">Ceiling Fans</option>
          </select>

          <textarea placeholder="Message" className="form-control mb-3" rows="4" />

          <button type="submit" className="btn btn-gold w-100">
            Submit Now
          </button>
        </form>

        </div>
      </div>
    </div>
  );
};

export default ContactUs;
