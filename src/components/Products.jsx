import"./Products.css";
import React from 'react'

const Products = () => {
  return (
    <section className="products" id="products">
        <h2>Our Featured Mattresses</h2>
        <p>Explore our popular mattress collections.</p>

        <div className="product-container">

            <div className="product-card">
                <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500" alt="Memory Foam Mattress" />
                <h3>Memory Foam Mattress</h3>
                <p>Comfortable matress for quality sleep.</p>
                <a href="/enquiry/Memory%20Foam%20Mattress"
                    target="_blank" 
                    rel="noopener noreferrer">Enquire Now</a>
            </div>

            <div className="product-card">
                <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500" alt="Latex Mattress"/>
                <h3>Latex Mattress</h3>
                <p>Responsive comfort and reliable support.</p>
                <a href="/enquiry/Latex%20Mattress"
                    target="_blank" 
                    rel="noopener noreferrer">Enquire Now</a>
            </div>

            <div className="product-card">
                <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500" alt="Orthopedic Mattress" />
                <h3>Orthopedic Mattress</h3>
                <p>Balanced support for restful sleep.</p>
                <a  href="/enquiry/Latex%20Mattress"
                    target="_blank" 
                    rel="noopener noreferrer">Enquire Now</a>
            </div>
        </div>
    </section>
  )
}

export default Products