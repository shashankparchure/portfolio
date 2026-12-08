import About from "./components/About";
import Contact from "./components/Contact";
import Dugout from "./components/Dugout";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Playbook from "./components/Playbook";
import Scoreboard from "./components/Scoreboard";
import Work from "./components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Header />
        <About />
        <Journey />
        <Playbook />
        <Work />
        <Scoreboard />
        <Dugout />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
