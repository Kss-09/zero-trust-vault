import { FaSpinner } from "react-icons/fa";

export default function Spinner({

                                    text = "Loading..."

                                }) {

    return (

        <div
            className="
                flex
                flex-col
                items-center
                justify-center
                py-16
            "
        >

            <FaSpinner
                className="
                    text-blue-600
                    text-5xl
                    animate-spin
                    mb-5
                "
            />

            <h2
                className="
                    text-xl
                    font-semibold
                    text-slate-700
                "
            >
                {text}
            </h2>

        </div>

    );
}