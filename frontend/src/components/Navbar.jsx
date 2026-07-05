import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {

    const { logout } =
        useAuth();

    return (

        <div
            className="
            sticky top-0 z-50 h-[70px] bg-white border-b shadow flex justify-between items-center px-6">

            <div
                className="
                flex
                gap-4">

                <Link
                    to="/vault">

                    Vault

                </Link>

                <Link
                    to="/upload">

                    Upload

                </Link>

            </div>

            <button
                onClick={logout}
                className="border hover:bg-gray-100 rounded-xl px-5 py-2.5 transition">

                Logout

            </button>

        </div>
    );
}