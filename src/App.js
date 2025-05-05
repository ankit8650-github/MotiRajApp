import React from 'react'
import './App.css';
// import Aos from 'aos';
// import 'aos/dist/aos.css'; 


import AppNavbar from './Component/Navbar/AppNavbar';
import AboutUs from './Component/AboutUs/AboutUs';
import OurServices from './Component/Services/OurServices';
import WhyChooseUs from './Component/WhyChooseUs/WhyChooseUs';
import FloatingButtons from './Component/FloatingButtons/FloatingButtons';
import Footer from './Component/Footer/Footer';
import FAQSection from './Component/FAQSection/FAQSection';
// import ContactUs from './Component/ContactUs/ContactUs';


function App() {
  return (
    <div>
      {/* <HeroSection /> */}
      <AppNavbar />
      <AboutUs />
      <OurServices />
      <WhyChooseUs />
      <FAQSection />
      <FloatingButtons />
      {/* <ContactUs /> */}
      <Footer />

    </div>
  );
}

export default App;


// function App() {
//   return <>
//     <Router>
//       <AppNavbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<AboutUs />} />
//         <Route path="/contact" element={<ContactUs />} />
//         <Route path="/mosquito" element={<MosquitoLanding />} />
//         <Route path="/interior" element={<InteriorLanding />} />
//         <Route path="/services" element={<OurService />} />
//         <Route path="/pest-control" element={<PestControlSection />} />
//         <Route path="/whychooseus" element={<WhyChooseUs />} />
//         <Route path="/faqs" element={<FAQSection />} />
//         <Route path="/testimonials" element={<TestimonialSection />} />

//       </Routes>
//       <FloatingButtons />
//       <Footer/>
//     </Router>
//   </>
// }

// export default App;
