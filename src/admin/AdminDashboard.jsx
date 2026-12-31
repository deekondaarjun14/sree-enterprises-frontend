
import React, { useState, useEffect } from 'react';
import "./AdminDashboard.css";
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {

    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Get saved admin credentials
    const adminAuth = sessionStorage.getItem("adminAuth");

    // Fetch all enquiries
    const fetchEnquiries = async () => {
        try {
            const response = await fetch(
                "http://localhost:8080/api/enquiries",
                {
                    headers: {
                        "Authorization": adminAuth
                    }
                }
            );

            if (response.status === 401 || response.status === 403) {
                sessionStorage.removeItem("adminAuth");
                navigate("/admin");
                return;
            }

            if (!response.ok) {
                throw new Error("Failed to fetch enquiries");
            }

            const data = await response.json();
            setEnquiries(data);

        } catch (error) {
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!adminAuth) {
            navigate("/admin/");
            return;
        }

        fetchEnquiries();
    }, []);

    // Delete an enquiry
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this enquiry?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8080/api/enquiries/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Authorization": adminAuth
                    }
                }
            );

            if (response.status === 401 || response.status === 403) {
                sessionStorage.removeItem("adminAuth");
                navigate("/admin");
                return;
            }

            if (!response.ok) {
                throw new Error("Failed to delete enquiry");
            }

            setEnquiries(prevEnquiries =>
                prevEnquiries.filter(enquiry => enquiry.id !== id)
            );

            alert("Enquiry deleted successfully!");

        } catch (error) {
            console.error("Delete Error:", error);
            alert("Unable to delete enquiry.");
        }
    };

    return (
        <div className="admin-dashboard">

            <h1>Admin Dashboard</h1>
            <p>Welcome to SREE SREENIVASA ENTERPRISES</p>

            <h2>Customer Enquiries</h2>

            {loading ? (
                <p>Loading enquiries...</p>
            ) : enquiries.length === 0 ? (
                <p>No enquiries found.</p>
            ) : (

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Customer Name</th>
                            <th>Phone Number</th>
                            <th>Product</th>
                            <th>Requirements</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {enquiries.map(enquiry => (
                            <tr key={enquiry.id}>
                                <td>{enquiry.id}</td>
                                <td>{enquiry.customerName}</td>
                                <td>{enquiry.phoneNumber}</td>
                                <td>{enquiry.productName}</td>
                                <td>{enquiry.requirements}</td>

                                <td>
                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(enquiry.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            )}

        </div>
    );
};

export default AdminDashboard;