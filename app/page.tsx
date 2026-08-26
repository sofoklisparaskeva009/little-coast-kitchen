import HeaderNav from "@/components/HeaderNav";
import HeroSection from "@/components/HeroSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import ReservationSection from "@/components/ReservationSection";
import AboutVisit from "@/components/AboutVisit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-[#05111D] text-[#F8F1E8] min-h-screen">
      <HeaderNav />
      <main>
        <HeroSection />
        <FeaturedDishes />
        <ReservationSection />
        <AboutVisit />
      </main>
      <Footer />
    </div>
  );
}


