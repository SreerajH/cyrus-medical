import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Treat from "@/components/Treat";
import WhyChoose from "@/components/WhyChoose";
import Doctor from "@/components/Doctor";
import Stories from "@/components/Stories";
import Visit from "@/components/Visit";
import BookBand from "@/components/BookBand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Treat />
        <WhyChoose />
        <Doctor />
        <Stories />
        <Visit />
        <BookBand />
      </main>
      <Footer />
    </>
  );
}
