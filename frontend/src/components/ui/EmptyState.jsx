import { motion } from "framer-motion";

import {
    FaFolderOpen,
    FaCloudUploadAlt
} from "react-icons/fa";

import {
    useNavigate
} from "react-router-dom";

export default function EmptyState() {

    const navigate =
        useNavigate();

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 20
            }}

            animate={{
                opacity: 1,
                y: 0
            }}

            className="
                bg-white
                border
                rounded-2xl
                shadow-sm
                p-12
                text-center
            "

        >

            <FaFolderOpen
                className="
                    text-7xl
                    text-blue-600
                    mx-auto
                    mb-6
                "
            />

            <h2
                className="
                    text-2xl
                    font-bold
                    text-slate-800
                "
            >

                Your Vault is Empty

            </h2>

            <p
                className="
                    text-slate-500
                    mt-3
                    max-w-md
                    mx-auto
                "
            >

                Upload your first encrypted document
                to securely store and access it
                anytime.

            </p>

            <button

                onClick={() =>
                    navigate("/upload")
                }

                className="
                    mt-8
                    inline-flex
                    items-center
                    gap-3
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    rounded-xl
                    px-6
                    py-3
                    transition
                "

            >

                <FaCloudUploadAlt />

                Upload File

            </button>

        </motion.div>

    );

}