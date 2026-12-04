import Header from "./components/Header";
import Hero from "./components/Hero";
// import TrustStrip from "./components/TrustStrip";
import Intro from "./components/Intro";
import Services from "./components/Services";
import Work from "./components/Work";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import React from "react";
import MarketingMotion from "./components/MarketingMotion";
import Awards from "./components/Awards";
import FloatingContacts from "./components/FloatingContacts";
import OfflineChat from "./components/OfflineChat";

export default function App() {
  return (
    <>
    
      <Header />
      <main>
       
        <Hero />
        {/* <TrustStrip /> */}
        <Intro />
        <Services />
        <MarketingMotion/>
        <Work />
        <WhyUs />
        <Testimonials />
        <Awards/>
        <Contact />
      </main>
      <Footer />

       <FloatingContacts />

        <OfflineChat />
    </>
  );
}
