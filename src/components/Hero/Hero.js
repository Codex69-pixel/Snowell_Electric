import React from "react";
import './Hero.css';
import dark_arrow from '../../assets/dark-arrow.png';

const Hero = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <div className="hero-text">
                    <h1>Snowell Electrics Quality Assured</h1>
                    <p>Our cutting-edge products designed for freelancers,
                        electrical engineers, tradesmen and e.t.c are engineered
                        to empower electricians in their field and give them the
                        tools they need to succeed in their industry.</p>
                    <button className="btn">Explore more <img src={dark_arrow} alt="arrow" /></button>
                </div>
            </div>
        </div>
    )
}
export default Hero;