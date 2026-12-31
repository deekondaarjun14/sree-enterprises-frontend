import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import "./AdminLogin.css";
const AdminLogin = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    const handleLogin = async (e) => {
        e.preventDefault();

        console.log("Login button clicked!");
        setError("");
        setLoading(true);

        const credentials = btoa(`${username}:${password}`);

        try {
            const response = await fetch(
                "http://localhost:8080/api/enquiries",
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Basic ${credentials}`
                    }
                }
            );

            console.log("Response Status:", response.status);

            if (response.ok) {

                console.log("Login successful!");

                sessionStorage.setItem(
                    "adminAuth",
                    `Basic ${credentials}`
                );

                const redirectPath =
                    location.state?.from || "/admin/dashboard";

                console.log("Redirecting to:", redirectPath);

                window.location.href = redirectPath;

            } else {
                console.log("Login failed!");
                setError("Invalid username or password");
            }

        } catch (error) {
            console.error("Login Error:", error);
            setError("Unable to connect to server");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login">

            <h2>Admin Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                {error && <p>{error}</p>}

            </form>

        </div>
    );
};

export default AdminLogin;