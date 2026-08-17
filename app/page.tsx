import HeroSection from "@/components/HeroSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import AboutVisit from "@/components/AboutVisit";

export default function Home() {
  return (
    <main className="bg-[#05111D] text-[#F8F1E8] min-h-screen">
      <HeroSection />
      <FeaturedDishes />
      <AboutVisit />
    </main>
  );
}

