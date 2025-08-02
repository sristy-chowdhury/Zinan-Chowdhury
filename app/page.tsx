import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import RecentWorks from "@/components/RecentWorks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="smooth-scroll">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Services />
      <RecentWorks />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
