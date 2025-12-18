import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BestSellers from "@/components/BestSellers";
import PromoGallery from "@/components/PromoGallery";
import Categories from "@/components/Categories";
import Reviews from "@/components/Reviews";
import CEOSection from "@/components/CEOSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <BestSellers />
      <PromoGallery />
      <Categories />
      <Reviews />
      <CEOSection />
      <Footer />
    </main>
  );
}
