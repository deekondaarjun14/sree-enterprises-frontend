import React from 'react'
import "./About.css";

const About = () => {
  return (
    <section className="about" id='about'>
        <div className="about-image">
            <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800" alt="Premium Mattress" />
        </div>
        <div className="about-content">
            <h2>About SREE SREENIVASA ENTERPRISES</h2>
            <p>
                SREE SREENIVASA ENTERPRISES is dedicated to
                    providing quality mattresses for comfortable
                    and restful sleep.
            </p>

            <p>
                We offer a range of mattress options for both
                    retail and wholesale customers, along with
                    customized mattress solutions to meet
                    individual requirements.    
            </p>
            <button onClick={
                ()=>document.getElementById("contact").scrollIntoView({behavior:'smooth'})
            }>Contact Us</button>
        </div>
    </section>
)
}

export default About