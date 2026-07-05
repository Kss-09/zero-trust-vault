import { motion } from "framer-motion";

import {
    FaDownload,
    FaTrash,
    FaFilePdf,
    FaFileImage,
    FaFileWord,
    FaFileArchive,
    FaFileAlt
} from "react-icons/fa";

function getFileIcon(mimeType) {

    if (!mimeType) {

        return <FaFileAlt className="text-gray-500 text-4xl" />;
    }

    if (mimeType.includes("pdf")) {

        return <FaFilePdf className="text-red-600 text-4xl" />;
    }

    if (mimeType.includes("image")) {

        return <FaFileImage className="text-green-600 text-4xl" />;
    }

    if (
        mimeType.includes("word") ||
        mimeType.includes("document") ||
        mimeType.includes("officedocument")
    ) {

        return <FaFileWord className="text-blue-600 text-4xl" />;
    }

    if (
        mimeType.includes("zip") ||
        mimeType.includes("rar") ||
        mimeType.includes("7z")
    ) {

        return <FaFileArchive className="text-yellow-500 text-4xl" />;
    }

    return <FaFileAlt className="text-gray-500 text-4xl" />;
}

function formatBytes(bytes) {

    if (!bytes) {

        return "0 B";
    }

    const units = [
        "B",
        "KB",
        "MB",
        "GB"
    ];

    let size = bytes;
    let unit = 0;

    while (
        size >= 1024 &&
        unit < units.length - 1
        ) {

        size /= 1024;
        unit++;
    }

    return `${size.toFixed(2)} ${units[unit]}`;
}

export default function FileCard({

                                     document,

                                     onDownload,

                                     onDelete

                                 }) {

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

            transition={{
                duration: 0.25
            }}

            whileHover={{
                y: -4
            }}

            className="
                bg-white
                rounded-2xl
                border
                shadow-sm
                hover:shadow-lg
                transition
                p-6
            "

        >

            <div className="flex items-start justify-between">

                <div className="flex gap-4">

                    {getFileIcon(
                        document.mimeType
                    )}

                    <div>

                        <h2
                            className="
                                font-semibold
                                text-lg
                                break-all
                            ">

                            {document.fileName}

                        </h2>

                        <p className="text-gray-500 text-sm mt-1">

                            {formatBytes(
                                document.fileSizeBytes
                            )}

                        </p>

                        <p className="text-gray-500 text-sm">

                            {
                                new Date(
                                    document.createdAt
                                ).toLocaleString()
                            }

                        </p>

                    </div>

                </div>

            </div>

            <div className="flex gap-3 mt-6">

                <button

                    onClick={() =>
                        onDownload(document)
                    }

                    className="
                        flex-1
                        flex
                        items-center
                        justify-center
                        gap-2
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        rounded-xl
                        py-2.5
                        transition
                    "

                >

                    <FaDownload />

                    Download

                </button>

                <button

                    onClick={() =>
                        onDelete(
                            document.id
                        )
                    }

                    className="
                        flex
                        items-center
                        justify-center
                        gap-2
                        bg-red-600
                        hover:bg-red-700
                        text-white
                        rounded-xl
                        px-5
                        transition
                    "

                >

                    <FaTrash />

                </button>

            </div>

        </motion.div>

    );

}