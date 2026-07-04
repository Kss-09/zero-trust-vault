import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { login, getSalt } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {

    const navigate = useNavigate();

    const { login: authLogin } =
        useAuth();

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    async function handleLogin() {

        try {

            const saltResponse =
                await getSalt(email);

            localStorage.setItem(
                "salt",
                saltResponse.salt
            );

            localStorage.setItem(
                "email",
                email
            );

            const response =
                await login({
                    email,
                    password
                });
            console.log(response);

            if (
                response.mfaRequired
            ) {

                navigate("/mfa");

                return;
            }

            authLogin(
                response.accessToken
            );

            localStorage.setItem(
                "refreshToken",
                response.refreshToken
            );

            navigate("/vault");

        } catch (error) {

            console.error(error);

            alert(
                "Login failed"
            );
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center">

            <div className="border rounded p-8 w-96">

                <h1 className="text-2xl font-bold mb-4">
                    Login
                </h1>

                <input
                    value={email}
                    onChange={(e) =>
                        setEmail(
                            e.target.value
                        )
                    }
                    placeholder="Email"
                    className="border p-2 w-full mb-3"
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }
                    placeholder="Password"
                    className="border p-2 w-full mb-3"
                />

                <button
                    onClick={handleLogin}
                    className="bg-black text-white px-4 py-2 rounded w-full">

                    Login

                </button>

                <div className="mt-4 text-center">

                    <Link
                        to="/register"
                        className="underline">

                        Register

                    </Link>

                </div>

            </div>

        </div>
    );
}