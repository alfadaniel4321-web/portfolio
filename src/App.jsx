import React from "react";
import Home from "./components/Home"
import About from "./components/About"
import Contact from "./components/Contact"
import Education from "./components/Education"
import Skills from "./components/Skills"
import Project from "./components/Project"
import Counter from "./components/Counter"
import Data from "./components/Data"
import Footer from "./components/Footer"

import "./App.css";
import Nav from "./components/nav";

function App(){
  return(
    <>
     <Nav />

      <Home />
      <About />
      <Education />
      <Skills />
      <Project />
      <Contact />

      <Footer />
    </>
  );
}
export default App;