import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../services/AuthApi";
import { connectSocket } from "../services/socket";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await loginUser({
                email: email,
                password: password
            });

            if (response.success) {

                // Connect Socket.IO after successful login
                connectSocket();

                alert(response.message);

                // Navigate to Dashboard
                navigate("/dashboard");
            }

        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-pink-50">

            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
            >

                <h2 className="text-2xl font-bold text-purple-900 text-center mb-6">
                    SafeHer Login
                </h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-4"
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border p-3 rounded-lg mb-4"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-lg"
                >
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;