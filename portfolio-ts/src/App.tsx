import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";

function App(){
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Marquee/>
        <section id="about"><h2>About</h2></section>
        <section id="work"><h2>Work</h2></section>
        <section id="contact"><h2>Contact</h2></section>
      </main>
    </>
  );
}

export default App;