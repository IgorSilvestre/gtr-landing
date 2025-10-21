import Footer from "../components/Footer";
import MenuDesktop from "../components/MenuDesktop";
import MenuMobile from "../components/MenuMobile";
import ButtonWhats from "../components/WhatsButton";
import EnergyHero from "./(components)/Hero";
import EnergyHighlights from "./(components)/Acquisitions";
import EnergySteps from "./(components)/Steps";

export default function Energia() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
        <EnergyHero />
        <EnergyHighlights />
        <EnergySteps />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
