import React from "react";
import Navbar from "../components/Navbar";
import About from "./About";
import Contact from "./Contact";
import Hero from "./Hero";

const Home = () => {
  return (
    <div className="h-full w-full bg-black">
      <div className="h-screen w-full bg-black ">
        <Navbar />
        <Hero />
        <About />
        <Contact />
      </div>
    </div>
  );
};

export default Home;
