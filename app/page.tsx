import HeroSection from "@/components/home/HeroSection";
import FurnitureCategories from "@/components/home/FurnitureCategories";
import CustomizationSection from "@/components/home/CustomizationSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import ProcessSection from "@/components/home/ProcessSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import MaterialsSection from "@/components/home/MaterialsSection";
import EnquiryForm from "@/components/home/EnquiryForm";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FurnitureCategories />
      <CustomizationSection />
      <PortfolioSection />
      <ProcessSection />
      <WhyChooseUs />
      <MaterialsSection />
      <EnquiryForm />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
