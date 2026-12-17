import Departments from "../../components/home/Departments";
import Doctors from "../../components/home/Doctors";
import Services from "../../components/home/Services";
import Hero from "../../components/home/Hero";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import About from "../../components/home/About";
import Testimonials from "../../components/home/Testimonials";
import Contact from "../../components/home/Contact";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Departments />
      <Doctors />
      <WhyChooseUs />
      <About />
      <Testimonials />
      <Contact/>
    </>
  );
}

export default Home;
