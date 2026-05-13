import React from "react";
import "./Hero.css";
import myPhoto from "./myphoto.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h2>Hello, I'm Alemu Kelemework a Third Year Computer Science Student in Mizan Tepi University</h2>  
          <p>Frontend Developer | React Developer</p>
          <a href="#projects"><br></br>
            <button className="hero-btn">View My Work</button>
          </a>
        </div>
        <div className="hero-image">
          <img src={myPhoto} alt="Alemu Kelemework" />
        </div>
      </div>
    </section>
  );
}

export default Hero;