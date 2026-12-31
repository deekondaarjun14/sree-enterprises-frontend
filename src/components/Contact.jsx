
import React, { useState } from 'react';
import "./Contact.css";

export const Contact = () => {

    const [customerName, setCustomerName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const contactData = {
            customerName: customerName,
            phoneNumber: phoneNumber,
            email: email,
            productName: "General Contact",
            requirements: message
        };

        try {
            setLoading(true);
            setStatus("");

            const response = await fetch(
                "http://localhost:8080/api/enquiries",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(contactData)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to submit enquiry");
            }

            setStatus("Your enquiry has been submitted successfully!");

            setCustomerName("");
            setPhoneNumber("");
            setEmail("");
            setMessage("");

        } catch (error) {
            console.error("Error:", error);
            setStatus("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className='contact' id='contact'>

            <h2>Get In Touch With Us</h2>

            <p>
                Have questions about our mattresses?
                Send us an enquiry and we'll contact you.
            </p>

            <form className='contact-container' onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder='Your Name'
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                />

                <input
                    type="tel"
                    placeholder='Mobile Number'
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder='Email Address (optional)'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <textarea
                    placeholder='Your Message'
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Enquiry"}
                </button>

                {status && <p>{status}</p>}

            </form>

        </section>
    );
};

export default Contact;
