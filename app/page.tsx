import HeaderNav from "@/components/HeaderNav";
import HeroSection from "@/components/HeroSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import AboutVisit from "@/components/AboutVisit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-[#05111D] text-[#F8F1E8] min-h-screen">
      <HeaderNav />
      <main>
        <HeroSection />
        <FeaturedDishes />
        <AboutVisit />
      </main>
      <Footer />
    </div>
  );
}


