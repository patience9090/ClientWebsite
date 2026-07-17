import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Stats from "./components/Stats/Stats";
import Topics from "./components/Topics/Topics";
import Videos from "./components/Videos/Videos";
import Quote from "./components/Quote/Quote";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import Session from "./components/Session/Session";
import Newsletter from "./components/Newsletter/Newsletter";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Topics />
      <Videos />
      <Quote />
      <About />
      <Testimonials />
      <Session />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;