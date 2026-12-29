import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Work from "./components/Work";
import Contact from "./components/Contact";

function App(){
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Marquee/>
        <About/>
        <Work/>
        <Contact/>
      </main>
    </>
  );
}

export default App;