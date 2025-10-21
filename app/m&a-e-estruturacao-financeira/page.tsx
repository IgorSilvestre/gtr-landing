import Footer from "../components/Footer";
import MenuDesktop from "../components/MenuDesktop";
import MenuMobile from "../components/MenuMobile";
import ButtonWhats from "../components/WhatsButton";
import Acquisitions from "./(components)/Acquisitions";
import Credit from "./(components)/Credit";
import HeroMea from "./(components)/Hero";
import Steps from "./(components)/Steps";


export default function Mea() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
        <HeroMea />
        <Acquisitions />
        <Steps />
        <Credit />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
