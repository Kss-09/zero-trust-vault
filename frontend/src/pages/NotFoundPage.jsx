import { Link } from "react-router-dom";

import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFoundPage() {

    return (

        <div
            className="
                min-h-screen
                flex
                flex-col
                justify-center
                items-center
                bg-slate-50
                px-6
            "
        >

            <FaExclamationTriangle
                className="
                    text-7xl
                    text-yellow-500
                    mb-6
                "
            />

            <h1
                className="
                    text-6xl
                    font-bold
                "
            >

                404

            </h1>

            <p
                className="
                    text-slate-500
                    mt-4
                    text-lg
                "
            >

                The page you're looking for doesn't exist.

            </p>

            <Link

                to="/vault"

                className="
                    mt-8
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-6
                    py-3
                    rounded-xl
                    transition
                "

            >

                Go to Vault

            </Link>

        </div>

    );

}