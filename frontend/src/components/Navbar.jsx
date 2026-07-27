import { Link, NavLink, useNavigate } from "react-router-dom";

import {
    FaShieldAlt,
    FaUpload,
    FaFolderOpen,
    FaSignOutAlt
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {

    const navigate =
        useNavigate();

    const { logout } =
        useAuth();

    function handleLogout() {

        logout();

        navigate("/login");

    }

    return (

        <nav
            className="
                sticky
                top-0
                z-50
                bg-white
                border-b
                shadow-sm
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-6
                    h-16
                    flex
                    items-center
                    justify-between
                "
            >

                <Link
                    to="/vault"
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >

                    <div
                        className="
                            w-10
                            h-10
                            rounded-xl
                            bg-blue-600
                            flex
                            items-center
                            justify-center
                            text-white
                        "
                    >

                        <FaShieldAlt />

                    </div>

                    <div>

                        <h1
                            className="
                                text-lg
                                font-bold
                            "
                        >

                            Zero Trust Vault

                        </h1>

                        <p
                            className="
                                text-xs
                                text-slate-500
                            "
                        >

                            Secure File Storage

                        </p>

                    </div>

                </Link>

                <div
                    className="
                        flex
                        items-center
                        gap-2
                    "
                >

                    <NavLink

                        to="/vault"

                        className={({ isActive }) =>

                            `
                                flex
                                items-center
                                gap-2
                                px-4
                                py-2
                                rounded-xl
                                transition

                                ${
                                isActive

                                    ?

                                    "bg-blue-600 text-white"

                                    :

                                    "hover:bg-slate-100"
                            }

                            `

                        }

                    >

                        <FaFolderOpen />

                        Vault

                    </NavLink>

                    <NavLink

                        to="/upload"

                        className={({ isActive }) =>

                            `
                                flex
                                items-center
                                gap-2
                                px-4
                                py-2
                                rounded-xl
                                transition

                                ${
                                isActive

                                    ?

                                    "bg-blue-600 text-white"

                                    :

                                    "hover:bg-slate-100"
                            }

                            `

                        }

                    >

                        <FaUpload />

                        Upload

                    </NavLink>

                    <button

                        onClick={handleLogout}

                        className="
                            flex
                            items-center
                            gap-2
                            px-4
                            py-2
                            rounded-xl
                            bg-red-600
                            hover:bg-red-700
                            text-white
                            transition
                        "

                    >

                        <FaSignOutAlt />

                        Logout

                    </button>

                </div>

            </div>

        </nav>

    );

}