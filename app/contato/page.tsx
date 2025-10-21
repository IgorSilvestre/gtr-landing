import Footer from "../components/Footer";
import MenuDesktop from "../components/MenuDesktop";
import MenuMobile from "../components/MenuMobile";
import ButtonWhats from "../components/WhatsButton";
import Banner from "./(components)/Banner";
import ContactForm from "./(components)/ContactForm";
import OfficesSection from "./(components)/OfficesSection";

export default function Contato() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
        <Banner />
        <ContactForm />
        <OfficesSection />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
