import { useState } from "react";
import { registerUser } from "../services/AuthApi";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerUser(form);

            alert(response.message);

            setForm({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Error registering user"
            );
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-pink-50">

            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

                <h2 className="text-2xl font-bold text-purple-900 text-center mb-6">
                    SafeHer Registration
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-4"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-4"
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg mb-4"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-lg"
                    >
                        Register
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Register;
