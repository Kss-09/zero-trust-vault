import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {

    const { logout } =
        useAuth();

    return (

        <div
            className="
            flex
            justify-between
            items-center
            p-4
            border-b">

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
                className="
                bg-black
                text-white
                px-4
                py-2
                rounded">

                Logout

            </button>

        </div>
    );
}