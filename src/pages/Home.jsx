import HeroSection from "../components/HeroSection";
import ProteinCalculator from "../components/ProteinCalculator";
import FamilyProteinPlanner from "../components/FamilyProteinPlanner";
import FoodCategories from "../components/FoodCategories";
import AppPromo from "../components/AppPromo";
import HowItWorks from "../components/HowItWorks";
import FranchiseSection from "../components/FranchiseSection";
import WhyChooseEatProtein from "../components/WhyChooseEatProtein";
import ProteinPacks from "../components/ProteinPacks";
//import About from "../components/About";
//import Refer from "../components/Refer";

export default function Home() {
  // Arriving here with { state: { scrollTo: "<section id>" } } is handled by
  // ScrollManager (one place, so scrolls do not fight each other).

  return (
    <div className="min-h-screen bg-white text-protein-text">
      <main>
        <section id="home" className="scroll-mt-24">
          <HeroSection />
        </section>

        <section id="protein-calculator" className="scroll-mt-24">
          <ProteinCalculator />
        </section>

        <section id="family-protein-planner" className="scroll-mt-24">
          <FamilyProteinPlanner />
        </section>
        <WhyChooseEatProtein />

        {/* <section id="protein-packs" className="scroll-mt-24">
          <ProteinPacks />
        </section> */}

        <section id="high-protein-foods" className="scroll-mt-24">
          <FoodCategories />
        </section>

        <section id="app-promo" className="scroll-mt-24">
          <AppPromo />
        </section>
        <section id="how-it-works" className="scroll-mt-24">
          <HowItWorks />
        </section>

        {/* <section id="about" className="scroll-mt-24">
          <About />
        </section>
        <section id="refer" className="scroll-mt-24">
          <Refer />
        </section> */}

        <section id="franchise" className="scroll-mt-24">
          <FranchiseSection />
        </section>

        
      </main>
    </div>
  );
}
