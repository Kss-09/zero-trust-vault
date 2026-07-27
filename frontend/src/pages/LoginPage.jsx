import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdEmail, MdLock } from "react-icons/md";
import toast from "react-hot-toast";

import AuthLayout from "../components/layout/AuthLayout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import { login, getSalt } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {

    const navigate = useNavigate();

    const { login: authLogin } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin() {

        try {

            setLoading(true);

            const saltResponse = await getSalt(email);

            localStorage.setItem(
                "salt",
                saltResponse.salt
            );

            localStorage.setItem(
                "email",
                email
            );

            const response = await login({
                email,
                password
            });

            if (response.mfaRequired) {

                navigate("/mfa");
                return;
            }

            authLogin(response.accessToken);

            localStorage.setItem(
                "refreshToken",
                response.refreshToken
            );

            toast.success(`Welcome back, ${email}!`);

            navigate("/vault");

        } catch (error) {

            console.error(error);

            toast.error("Invalid email or password");

        } finally {

            setLoading(false);
        }
    }

    return (

        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to your Zero Trust Vault">

            <div className="space-y-5">

                <div className="relative">

                    <MdEmail
                        className="absolute left-4 top-4 text-gray-400"
                        size={22}
                    />

                    <div className="pl-8">

                        <Input
                            placeholder="Email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                    </div>

                </div>

                <div className="relative">

                    <MdLock
                        className="absolute left-4 top-4 text-gray-400"
                        size={22}
                    />

                    <div className="pl-8">

                        <Input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />

                    </div>

                </div>

                <div className="text-right">

                    <button
                        className="text-sm text-blue-600 hover:underline">

                        Forgot Password?

                    </button>

                </div>

                <Button
                    onClick={handleLogin}
                    disabled={loading}>

                    {loading ? "Signing In..." : "Login"}

                </Button>

                <div className="text-center text-sm">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-blue-600 hover:underline">

                        Register

                    </Link>

                </div>

            </div>

        </AuthLayout>
    );
}