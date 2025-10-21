import Footer from "../components/Footer";
import MenuDesktop from "../components/MenuDesktop";
import MenuMobile from "../components/MenuMobile";
import ButtonWhats from "../components/WhatsButton";
import Acting from "./(components)/Acting";
import Banner from "./(components)/Banner";
import History from "./(components)/History";



export default function Sobre() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
      <Banner />
      <History />
      <Acting />
     <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
