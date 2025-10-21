import Footer from "../components/Footer";
import MenuDesktopPolicy from "../components/MenuDesktopPolicy";
import MenuMobilePolicy from "../components/MenuMobilePolicy";
import ButtonWhats from "../components/WhatsButton";
import { Text } from "./(components)/Text";

export default function PoliticaDePrivacidade() {
  return (
    <div className="">
      <header className="">
        <MenuDesktopPolicy />
        <MenuMobilePolicy />
      </header>
      <main className="">
        <ButtonWhats />
        <Text />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
