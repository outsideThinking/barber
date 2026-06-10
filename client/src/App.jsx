import { useEffect } from 'react';
import About from './components/About';
import AdminPanel from './components/AdminPanel';
import BeforeAfter from './components/BeforeAfter';
import Blog from './components/Blog';
import Booking from './components/Booking';
import Contact from './components/Contact';
import ExtraFeatures from './components/ExtraFeatures';
import FAQ from './components/FAQ';
import FloatingButtons from './components/FloatingButtons';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import Services from './components/Services';
import SpecialOffer from './components/SpecialOffer';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import WhyChoose from './components/WhyChoose';

const App = () => {
  const isAdminPage = window.location.pathname === '/admin';

  useEffect(() => {
    if (isAdminPage) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [isAdminPage]);

  if (isAdminPage) {
    return <AdminPanel />;
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="reveal"><About /></div>
        <div className="reveal"><Services /></div>
        <div className="reveal"><Pricing /></div>
        <div className="reveal"><Gallery /></div>
        <div className="reveal"><Team /></div>
        <div className="reveal"><Testimonials /></div>
        <div className="reveal"><Booking /></div>
        <div className="reveal"><Blog /></div>
        <WhyChoose />
        <SpecialOffer />
        <BeforeAfter />
        <ExtraFeatures />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default App;
