import React from 'react'
import "./Categories.css";
const Categories=()=>{
    return(
        <section className='categories' id='categories'>
            <h2>Explore Our Mattress Collections</h2>
            <p>find the right comfort for your sleep.</p>

            <div className='category-container'>
                <div className="category-card">
                     <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500" alt="Memory Foam Mattress" />
                    <h3>Memory Foam</h3>
                    <p>Enjoy personalized comfort and pressure relief.</p>
                </div>

                <div className="category-card">
                    <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500" />
                    <h3>Latex Matresses</h3>
                    <p>Experience responsive support and comfort.</p>
                </div>

                <div className="category-card">
                    <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500" alt="Orthopedic Mattress" />
                    <h3>Orthopedic Mattresses</h3>
                    <p>Get balanced support for a comfortable sleep.</p>
                </div>
                <div className="category-card">
                     <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500" alt="Customized Mattress" />
                    <h3>Customized Mattresses</h3>
                    <p>Get mattresses made according to your required size, thickness and comfort preferences.</p>
                </div>
            </div>
        </section>
    )
}

export default Categories