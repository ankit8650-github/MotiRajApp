import './OurServices.css';

const services = [
  {
    id: 0,
    title: 'Tall Tubular Inverter Battery',
    image: '/assets/Tubler.webp',
  },
    {
      id: 1,
    title: 'HOME UPS',
    image: '/assets/UPS.webp',
  },
  {
    id: 2,
    title: 'Jumbo Tubular Inverter Battery',
    image: '/assets/Automotive.webp',
  },
  {
    id: 3,
    title: 'RO Membrane',
    image: '/assets/Membrane.webp',
  },

  {
    id: 4,
    title: 'RO Water Purifier',
    image: '/assets/MotiRO.webp',
  },
  {
    id: 5,
    title: 'Celing Fans',
    image: '/assets/Motifan.webp',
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
