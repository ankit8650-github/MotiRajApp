import './OurServices.css';

const services = [
  {
    title: 'Tall Tubler Inverter Battery',
    image: '/assets/Automotive.jpeg',
  },
    {
    title: 'HOME UPS',
    image: '/assets/Inverter.jpeg',
  },
  {
    title: 'Jumbo Tubler Inverter Battery',
    image: '/assets/Jumbo.jpeg',
  },

  {
    title: 'Celing Fans',
    image: '/assets/Fan.png',
  },
  {
    title: 'RO Water Purifier',
    image: '/assets/RO.png',
  },
  {
    title: 'RO Membrane',
    image: '/assets/Membrane.jpeg',
  },

];

const OurServices = () => {

  return (
    <>
    <section id='products' className="services-section">
      <div className="text-center mb-5">
        <p className="subtitle">WHAT WE DO</p>
        <h2 className="main-title">Our <span>Products</span></h2>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div
            key={service.id}
            className="service-card"
          >
            <div
              className="service-image"
              style={{ backgroundImage: `url(${service.image})` }}
            ></div>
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
