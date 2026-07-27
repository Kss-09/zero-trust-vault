import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { mfaLogin } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function MfaPage() {

    const [code, setCode] =
        useState("");

    const navigate =
        useNavigate();

    const { login } =
        useAuth();

    async function handleVerify() {

        try {

            const email =
                localStorage.getItem(
                    "email"
                );

            const response =
                await mfaLogin({
                    email,
                    code:
                        Number(code)
                });

            login(
                response.accessToken
            );

            localStorage.setItem(
                "refreshToken",
                response.refreshToken
            );

            navigate("/vault");

        } catch (error) {

            console.error(error);

            toast.error(
                "Invalid MFA code"
            );
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center">

            <div className="rounded-2xl border bg-white shadow-sm hover:shadow-lg transition duration-300 p-8 w-96">

                <h1 className="text-2xl font-bold mb-4">
                    MFA Verification
                </h1>

                <input
                    value={code}
                    onChange={(e) =>
                        setCode(
                            e.target.value
                        )
                    }
                    placeholder="6 Digit Code"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 mb-3 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <button
                    onClick={handleVerify}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-2.5 font-medium transition">

                    Verify

                </button>

            </div>

        </div>
    );
}