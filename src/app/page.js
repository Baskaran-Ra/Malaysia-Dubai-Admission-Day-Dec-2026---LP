import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import WhyChoose from "@/components/WhyChoose";
import Process from "@/components/Process";
import InstitutionsSection from "@/components/InstitutionsSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Popular from "@/components/Popular";
import Audience from "@/components/Audience";
import LimitedSeats from "@/components/LimitedSeats";
import ScrollTop from "@/components/ScrollTop";

export default function Home() {
  return (
    <>      <Header />
      <main>
        <Hero />        
        <WhyChoose />        
        <Process />                
        <Popular />
        <Audience />
        <LimitedSeats />
        <Testimonials />
      </main>
      <Footer />
      <ScrollTop />
      </>
    
  );
}
