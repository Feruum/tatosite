import Noise from './components/Noise';
import BgPhotos from './components/BgPhotos';
import Marquee from './components/Marquee';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Flash from './components/Flash';
import Custom from './components/Custom';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Noise />
      <BgPhotos />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Flash />
        <Custom />
        <Gallery />
        <Booking />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default App;
