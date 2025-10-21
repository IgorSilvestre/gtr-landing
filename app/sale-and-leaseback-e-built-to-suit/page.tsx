import Footer from "../components/Footer";
import MenuDesktop from "../components/MenuDesktop";
import MenuMobile from "../components/MenuMobile";
import ButtonWhats from "../components/WhatsButton";
import Built from "./(components)/Built";

import HeroSale from "./(components)/Hero";
import SaleSection from "./(components)/SaleSection";
import Steps from "./(components)/Steps";

export default function Sale() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
        <HeroSale />
        <SaleSection />
        <Built />
        <Steps />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
