import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProblemsSection from '@/components/ProblemsSection';
import ServicesSection from '@/components/ServicesSection';
import InvestmentStrategies from '@/components/strategies/InvestmentStrategies';
import ConsultationFlow from '@/components/ConsultationFlow';
import TrainingSection from '@/components/TrainingSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import BookConsultation from '@/components/BookConsultation';
import FAQ from '@/components/FAQ';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProblemsSection />
      <ServicesSection />
      <InvestmentStrategies />
      <ConsultationFlow />
      <TrainingSection />
      <WhyChooseUs />
      <BookConsultation />
      <FAQ />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
