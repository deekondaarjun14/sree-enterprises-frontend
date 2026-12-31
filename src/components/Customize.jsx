
import React, { useState } from 'react';
import "./Customize.css";

const Customize = () => {

    const [customerName, setCustomerName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [mattressType, setMattressType] = useState("");
    const [length, setLength] = useState("");
    const [width, setWidth] = useState("");
    const [thickness, setThickness] = useState("");
    const [additionalRequirements, setAdditionalRequirements] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const requirements = `
            Length: ${length}
            Width: ${width}
            Thickness: ${thickness}
            Additional Requirements: ${additionalRequirements}
        `;

        const enquiryData = {
            customerName: customerName,
            phoneNumber: phoneNumber,
            productName: mattressType,
            requirements: requirements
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
                    body: JSON.stringify(enquiryData)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to submit enquiry");
            }

            setStatus("Your customization enquiry submitted successfully!");

            setCustomerName("");
            setPhoneNumber("");
            setMattressType("");
            setLength("");
            setWidth("");
            setThickness("");
            setAdditionalRequirements("");

        } catch (error) {
            console.error("Error:", error);
            setStatus("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className='customize' id='custamize'>

            <h2>Customize your Mattresses</h2>

            <p>
                Get a mattress designed according to your preferred size
                and comfort requirements.
            </p>

            <form className='customize-content' onSubmit={handleSubmit}>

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

                <select
                    value={mattressType}
                    onChange={(e) => setMattressType(e.target.value)}
                    required
                >
                    <option value="">Select Mattress Type</option>
                    <option value="Memory Foam">Memory Foam</option>
                    <option value="Latex">Latex</option>
                    <option value="Orthopedic">Orthopedic</option>
                </select>

                <input
                    type="text"
                    placeholder='Required Length'
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder='Required Width'
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder='Required Thickness'
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    required
                />

                <textarea
                    placeholder='Additional Requirements'
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Enquiry"}
                </button>

                {status && <p>{status}</p>}

            </form>

        </section>
    );
};

export default Customize;