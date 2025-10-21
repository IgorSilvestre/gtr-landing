import Client from "./(home)/components/Client";
import Hero from "./(home)/components/Hero";
import HighlightsSlider from "./(home)/components/HighlightsSlider";
import HighlightsText from "./(home)/components/HighlightsTexts";
import Services from "./(home)/components/Services";
import ServicesSlider from "./(home)/components/ServicesSlider";
import Trajectory from "./(home)/components/Trajectory";
import TrajectoryText from "./(home)/components/TrajectoryText";
import Trust from "./(home)/components/Trust";
import CookieConsentBanner from "./components/CookieConsentBanner";
import Footer from "./components/Footer";
import MenuDesktop from "./components/MenuDesktop";
import MenuMobile from "./components/MenuMobile";
import ButtonWhats from "./components/WhatsButton";

export default function Home() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
        <Hero />
        <TrajectoryText />
        <Trajectory />
        <Services />
        <ServicesSlider />
        <Trust />
        <HighlightsText />
        <HighlightsSlider />
        <Client />
        <CookieConsentBanner />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
