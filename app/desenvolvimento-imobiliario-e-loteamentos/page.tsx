import Footer from "../components/Footer";
import MenuDesktop from "../components/MenuDesktop";
import MenuMobile from "../components/MenuMobile";
import ButtonWhats from "../components/WhatsButton";
import Development from "./(components)/development";
import HeroDesenvolvimento from "./(components)/Hero";
import Loteamento from "./(components)/Loteamento";

export default function Mea() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
        <HeroDesenvolvimento />
        <Development />
        <Loteamento />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
