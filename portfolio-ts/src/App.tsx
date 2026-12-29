import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Work from "./components/Work";

function App(){
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Marquee/>
        <About/>
        <Work/>
        <section id="contact"><h2>Contact</h2></section>
      </main>
    </>
  );
}

export default App;