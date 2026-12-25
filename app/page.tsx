import ChefBand from "@/components/ChefBand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HomeCards from "@/components/HomeCards";
import Nav from "@/components/Nav";
import ReserveModal from "@/components/ReserveModal";
import Strip from "@/components/Strip";
import Yuzu from "@/components/Yuzu";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HomeCards />
        <ChefBand />
        <Yuzu />
        <Strip />
        <Contact />
      </main>
      <Footer />
      <ReserveModal />
    </>
  );
}
