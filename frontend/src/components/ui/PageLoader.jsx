import { FaShieldAlt } from "react-icons/fa";

export default function PageLoader() {

    return (

        <div
            className="
                min-h-screen
                flex
                flex-col
                justify-center
                items-center
                bg-slate-50
            "
        >

            <FaShieldAlt
                className="
                    text-6xl
                    text-blue-600
                    animate-pulse
                    mb-4
                "
            />

            <h2
                className="
                    text-xl
                    font-semibold
                "
            >

                Zero Trust Vault

            </h2>

            <p
                className="
                    text-slate-500
                    mt-2
                "
            >

                Loading...

            </p>

        </div>

    );

}