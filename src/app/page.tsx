import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyMe from "@/components/WhyMe";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ChatWidget from "@/components/chatbot/ChatWidget";
import CertificatesSection from "@/components/certificates/CertificatesSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <WhyMe />
        <CertificatesSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
      <ChatWidget />
    </>
  );
}
