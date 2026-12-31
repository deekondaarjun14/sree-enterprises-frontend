import React from 'react'
import "./footer.css";
const Footer = () => {
  return (
    <footer className='footer'>
        <div className='footer-container'>

            <div className='footer-about'>
                <h2>SREE SREENIVASA ENTERPRISES</h2>
                <p>Quality mattresses for better sleep. Retail, wholesale and customized mattress solutions.</p>
            </div>

            <div className='footer-links'>
                <h3>Quick Lincks</h3>
                <a href="#home">Home</a>
                <a href="#products">Products</a>
                <a href="#about">About Us</a>
                <a href="#contact">Cantact Us</a>
            </div>

            <div className='footer-contact'>
                <h3>Contact Information</h3>
                <p>
                    <strong>Phone:</strong>
                    <a href="tel:7675889488">7675889488</a>
                </p>
                <p>
                    <strong>Address:</strong>
                    Near Khammam X Road, Thammara, Suryapet District, Telangana-508206.
                </p>
            </div>
        </div>

        <div className='footer-bottom'>
            <p>© 2026 SREE SREENIVASA ENTERPRISES.All Rights Reserved.</p>
        </div>
    </footer>
  )
}

export default Footer