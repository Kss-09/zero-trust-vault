import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdEmail, MdLock } from "react-icons/md";
import toast from "react-hot-toast";

import AuthLayout from "../components/layout/AuthLayout";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import { register } from "../api/authApi";

export default function RegisterPage() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);

    async function handleRegister() {

        if (password !== confirmPassword) {

            toast.error("Passwords do not match");

            return;
        }

        try {

            setLoading(true);

            await register({
                email,
                password
            });

            toast.success("Account created successfully");

            navigate("/login");

        } catch (error) {

            console.error(error);

            toast.error("Registration failed");

        } finally {

            setLoading(false);
        }
    }

    return (

        <AuthLayout
            title="Create Account"
            subtitle="Create your secure vault account">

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

                <div className="relative">

                    <MdLock
                        className="absolute left-4 top-4 text-gray-400"
                        size={22}
                    />

                    <div className="pl-8">

                        <Input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                        />

                    </div>

                </div>

                <Button
                    onClick={handleRegister}
                    disabled={loading}>

                    {loading ? "Creating Account..." : "Register"}

                </Button>

                <div className="text-center text-sm">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600 hover:underline">

                        Login

                    </Link>

                </div>

            </div>

        </AuthLayout>
    );
}