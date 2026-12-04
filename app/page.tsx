import Header from "@/components/header";
import HeroSection from "@/components/herosection";
import Footer from "@/components/footer";
import Categories from "@/components/categories";
export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-page-bg text-text-body">
      <Header />
      <main className="flex-1 w-full flex flex-col">
        <HeroSection />
        <Categories />
      </main>
      <Footer />
    </div>
  );
}
