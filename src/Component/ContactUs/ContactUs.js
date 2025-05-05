import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <div id='contact' className="mosquito-section d-flex align-items-center text-white">
      <div className="container d-flex flex-wrap justify-content-between">
        <div className="content-left col-lg-6 col-md-6 col-12  d-none">
          <h className="fw-bold text-dark"><span className='motirajtext'>Motiraj</span> Power Private Limited</h>
          <p className="mt-3 lead">
            Protect your home from mosquitoes with our premium mosquito net
            installations. Book a FREE consultation today and keep your family safe!
          </p>
        </div>

        <div className="form-card bg-white text-dark p-4 rounded shadow col-lg-4 col-md-5 col-12 mt-4 mt-md-0">
          <h5 className="mb-3 fw-semibold">Get In Touch With Us</h5>
          <form>
            <input type="text" placeholder="Name" className="form-control mb-3" />
            <input type="text" placeholder="Mobile No." className="form-control mb-3" />
            <button type="submit" className="btn btn-gold w-100 ">
              Submit Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
