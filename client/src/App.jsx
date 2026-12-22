import React from "react";
import Navbar from "./component/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Info from "./pages/Info.jsx";
import Project from "./pages/Projects.jsx";
import Social from "./pages/Social.jsx";
import Contact from "./pages/Contact.jsx";

const App = () => {
  return (
    <div>
      <Navbar />
      <section id="home" className="scroll-mt-24">
        <Home />
      </section>
      <section id="info" className="scroll-mt-24">
        <Info />
      </section>
      <section id="project" className="scroll-mt-24">
        <Project />
      </section>
      <section id="social" className="scroll-mt-24">
        <Social />
      </section>
      <section id="contact" className="scroll-mt-24">
        <Contact />
      </section>
    </div>
  );
};

export default App;
