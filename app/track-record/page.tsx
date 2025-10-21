import Footer from "../components/Footer";
import MenuDesktop from "../components/MenuDesktop";
import MenuMobile from "../components/MenuMobile";
import ButtonWhats from "../components/WhatsButton";
import TrackGrid from "./(components)/TrackGrid";
import HeroTrack from "./(components)/Hero";
import MapSection from "./(components)/MapSection";

export default function TrackRecord() {
  return (
    <div className="">
      <header className="">
        <MenuDesktop />
        <MenuMobile />
      </header>
      <main className="">
        <ButtonWhats />
        <HeroTrack />
        <TrackGrid />
        <MapSection />
        <Footer />
      </main>
      <footer className=""></footer>
    </div>
  );
}
