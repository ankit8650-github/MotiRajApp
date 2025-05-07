import React from "react";
import "./WhyChooseUs.css";

const features = [
  {
    icon: "https://img.icons8.com/color/100/teamwork.png",
    title: "High End Innovation Team",
    highlight: "Engineers",
    text: "We are having our Innovation team who work day & night to innovate new ideas.",
  },
  {
    icon: "https://img.icons8.com/color/100/data-configuration.png",
    title: "R & D Facility",
    highlight: "Testing Facility",
    text: "Motiraj Power has its own in-house R&D Center with testing facility.",
  },
  {
    icon: "https://img.icons8.com/color/100/parachute.png",
    title: "Supply in Pan India",
    highlight: null,
    text: "Motiraj Power has a huge footprint across India as a battery supplier.",
  },
  {
    icon: "https://img.icons8.com/color/100/star--v1.png",
    title: "20+ Years of Experience",
    highlight: "Manufacturing",
    text: "Motiraj Power is a recognized name in Inverter Battery Manufacturing for over 20 years.",
  },
];

const WhyChooseUs = () => {
  return (
    <div id="whychooseus" className="whychoose-container py-5">
      <div className="container">
      <h2 className="main-heading">
        Why Choose <span className="motirajtext">Motiraj Power</span> Pvt Ltd?
      </h2>
      <div className="row g-4">
        {features.map((feature, index) => (
          <div className="col-md-6 col-lg-3" key={index}>
            <div className="card h-100 shadow text-center p-3 custom-card">
            <div className="icon-wrapper d-flex justify-content-center">
              <img src={feature.icon} alt={feature.title} className="card-icon" />
            </div>
              <div className="card-body">
                <h5 className="card-title">{feature.title}</h5>
                {feature.highlight && <div className="highlight-text">{feature.highlight}</div>}
                <p className="card-text">{feature.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
