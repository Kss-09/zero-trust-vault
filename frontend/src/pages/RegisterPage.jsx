import { useState } from "react";
import { register } from "../api/authApi";

export default function RegisterPage() {

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    async function handleRegister() {

        try {

            await register({
                email,
                password
            });

            alert(
                "Registration successful"
            );

        } catch {

            alert(
                "Registration failed"
            );
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center">

            <div className="border p-8 rounded w-96">

                <h1 className="text-2xl font-bold mb-4">
                    Register
                </h1>

                <input
                    value={email}
                    onChange={e =>
                        setEmail(e.target.value)}
                    placeholder="Email"
                    className="border p-2 w-full mb-3"
                />

                <input
                    type="password"
                    value={password}
                    onChange={e =>
                        setPassword(e.target.value)}
                    placeholder="Password"
                    className="border p-2 w-full mb-3"
                />

                <button
                    onClick={handleRegister}
                    className="bg-black text-white px-4 py-2 rounded w-full">

                    Register

                </button>

            </div>

        </div>
    );
}