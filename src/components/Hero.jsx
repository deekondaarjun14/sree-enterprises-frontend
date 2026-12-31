import "./Hero.css";

import React from 'react'

const Hero=()=>{
    return(
        <section className="hero" id="home">
            <div className="hero-content">
                <h1 className="hero-head">Experience the Comfort of Premium Mattresses</h1>
                <p className="hero-para">
                    Discover premium qulity mattresses for better sleep and a healthier lifestyle.
                </p>
                <button onClick={
                    ()=>document.getElementById("products").scrollIntoView({behavior:"smooth"})
                }>Enquiry Now</button>
            </div>
        </section>
    )
}

export default Hero