import React from "react";
import "./FAQSection.css";
import Accordion from "react-bootstrap/Accordion";
import 'bootstrap/dist/css/bootstrap.min.css';

const faqs = [
  {
    question: "What services does Motiraj Power pvt ltd provide?",
    answer:
      "Motiraj Power Pvt. Ltd. specializes in manufacturing Inverter Batteries, E-Rickshaw Batteries, Automotive Batteries, Inverters, RO Membranes, RO Water Purifiers, and Ceiling Fans.",
  },
  {
    question: " Are your inverter batteries suitable for home and commercial use??",
    answer:
      "Yes, our inverter batteries are designed for both residential and commercial applications, offering long backup and reliable performance.",
  },
  {
    question: "Do you offer installation support for RO systems and inverters?",
    answer:
      "Yes, we provide installation assistance through our authorized service centers and technicians over pan India.",
  },
  {
    question: "What is the difference between your E-Rickshaw and automotive batteries?",
    answer:
      "E-Rickshaw batteries are specifically engineered for deep discharge and frequent charging cycles, while automotive batteries are optimized for engine cranking and short bursts of high power.",
  },
  {
    question: "How can I contact Motiraj Power for service or support?",
    answer:
      "You can reach us via phone at (+91) 9050416041 or email us at motirajpower@gmail.com. Our customer support team is available Monday to Saturday during business hours.",
  },
  {
    question: "Where is Motiraj Power pvt ltd located?",
    answer:
      "Motiraj Power Private Limited, Palwal Road Mandkola, Haryana, India - 121103",
  },
];

const FAQSection = () => {
  return (
    <section className="faq-section text-dark py-5" id="faqs">
      <div className="container">
        <div className="row align-items-center gx-5">
          {/* Left Image */}
          <div className="col-lg-6 mb-4 mb-lg-0 ">
            <img
              src="/assets/faq-girls.jpg"
              alt="FAQ illustration"
              className="img-fluid rounded faq-image"
            />
          </div>

          {/* Right FAQ */}
          <div className="col-lg-6">
            <p className="faq-tag mb-2">QUESTIONS</p>
            <h2 className="faq-title mb-4">Frequently asked questions</h2>
            <Accordion defaultActiveKey="0" flush className="custom-accordion">
              {faqs.map((faq, index) => (
                <Accordion.Item
                  eventKey={index.toString()}
                  key={index}
                  data-aos="fade-up" // Adding fade-up animation
                >
                  <Accordion.Header>{faq.question}</Accordion.Header>
                  <Accordion.Body>{faq.answer}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
