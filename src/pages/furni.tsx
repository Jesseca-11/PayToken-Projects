import "../styles/_furni.scss";
import { Testimonial } from "../components/home/Testimonial";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import About from "./about";

const Furni = () => {
  return (
    <div className="">
      <main>
        <Hero />

        {/* <!-- features --> */}
        <Features />

        {/* <!-- About page --> */}
        <About />

        {/* Testmonails  */}
        <Testimonial />
      </main>
    </div>
  );
};

export default Furni;
