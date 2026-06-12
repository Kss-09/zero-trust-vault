import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { mfaLogin } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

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

            alert(
                "Invalid MFA code"
            );
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center">

            <div className="border rounded p-8 w-96">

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
                    className="border p-2 w-full mb-3"
                />

                <button
                    onClick={handleVerify}
                    className="bg-black text-white px-4 py-2 rounded w-full">

                    Verify

                </button>

            </div>

        </div>
    );
}