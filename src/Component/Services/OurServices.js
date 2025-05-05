import React, { useState} from 'react';
import './OurServices.css';

const services = [
  {
    id: 1,
    title: 'Automotive Batteries',
    image: '/assets/Automotive.png',
  },
  {
    id: 2,
    title: 'Inverters',
    image: '/assets/Inverter.jpeg',
  },
  {
    id: 3,
    title: 'E-Rickshaw Batteries',
    image: '/assets/E-rikshaw.jpeg',
  },
  {
    id: 4,
    title: 'RO Membrane',
    image: '/assets/Membrane.jpeg',
  },
  {
    id: 5,
    title: 'RO Water Purifier',
    image: '/assets/RO.png',
  },
  {
    id: 6,
    title: 'Celing Fans',
    image: '/assets/Fan.png',
  },
];

const OurServices = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <>
    <section id='ourservices' className="services-section">
      <div className="text-center mb-5">
        <p className="subtitle">WHAT WE DO</p>
        <h2 className="main-title">Our <span>Services</span></h2>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div
            key={service.id}
            className="service-card"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div
              className="service-image"
              style={{ backgroundImage: `url(${service.image})` }}
            ></div>
            <div className={`service-number ${hoveredIndex === index ? 'active' : ''}`}>
              {String(service.id).padStart(2, '0')}
            </div>
            <div className="service-title">
              {service.title}
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  );
};

export default OurServices;
