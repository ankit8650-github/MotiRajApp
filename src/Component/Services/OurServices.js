import './OurServices.css';

const services = [
  {
    title: 'Automotive Batteries',
    image: '/assets/Automotive.jpeg',
  },
  {
    title: 'Inverters Batteries',
    image: '/assets/Jumbo.jpeg',
  },
  {
    title: 'Jumbo Tublers Batteries',
    image: '/assets/Tubler.jpeg',
  },
  {
    title: 'E-Rickshaw Batteries',
    image: '/assets/E-rikshaw.jpeg',
  },
  {

    title: 'Inverters',
    image: '/assets/Inverter.jpeg',
  },
  {
    title: 'RO Water Purifier',
    image: '/assets/RO.png',
  },
  {
    title: 'RO Membrane',
    image: '/assets/Membrane.jpeg',
  },
  {
    title: 'Celing Fans',
    image: '/assets/Fan.png',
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
