import Header from "@/components/header";
import HeroSection from "@/components/herosection";
import Footer from "@/components/footer";
import Categories from "@/components/categories";
import FilmStrip from "@/components/filmstrip";
import Coordinator from "@/components/coordinator";
import ContactUs from "@/components/contactus";
import Faqs from "@/components/faqs";
export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-page-bg text-text-body">
      <Header />
      <main className="flex-1 w-full flex flex-col">
        <HeroSection />
        <Categories />
        <FilmStrip />
        <Coordinator />
        <section
          id="contact"
          className="w-full bg-page-bg py-14 sm:py-16 lg:py-20 border-t border-outline-gold/45"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <ContactUs />
            <Faqs />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
