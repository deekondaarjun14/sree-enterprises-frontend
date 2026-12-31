
import React, { useState } from 'react';
import "./Enquiry.css";
import { useParams } from "react-router-dom";

const Enquiry = () => {

    const { productName } = useParams();

    const [customerName, setCustomerName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [requirements, setRequirements] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const enquiryData = {
            customerName: customerName,
            phoneNumber: phoneNumber,
            productName: productName,
            requirements: requirements
        };

        try {
            setLoading(true);
            setMessage("");

            const response = await fetch(
                "http://localhost:8080/api/enquiries",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(enquiryData)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to submit enquiry");
            }

            const result = await response.json();

            setMessage("Enquiry submitted successfully!");

            setCustomerName("");
            setPhoneNumber("");
            setRequirements("");

            console.log("Saved Enquiry:", result);

        } catch (error) {
            console.error("Error:", error);
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className='enquiry'>

            <h2>Product Enquiry</h2>

            <p>Interested in this mattress? Send us your details.</p>

            <form className='enquiry-form' onSubmit={handleSubmit}>

                <label>Selected mattress</label>
                <input
                    type="text"
                    value={productName || ""}
                    readOnly
                />

                <label>Your Name</label>
                <input
                    type="text"
                    placeholder='Enter your name'
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                />

                <label>Mobile Number</label>
                <input
                    type="tel"
                    placeholder='Enter your mobile number'
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                />

                <label>Message</label>
                <input
                    type="text"
                    placeholder='Any additional requirements?'
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Enquiry"}
                </button>

                {message && <p>{message}</p>}

            </form>

        </section>
    );
};

export default Enquiry;
