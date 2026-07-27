import {
    FaFilePdf,
    FaFileImage,
    FaFileWord,
    FaFileArchive,
    FaFileAlt
} from "react-icons/fa";

function getIcon(type) {

    if (!type)
        return <FaFileAlt className="text-5xl text-gray-500" />;

    if (type.includes("pdf"))
        return <FaFilePdf className="text-5xl text-red-600" />;

    if (type.includes("image"))
        return <FaFileImage className="text-5xl text-green-600" />;

    if (
        type.includes("word") ||
        type.includes("document") ||
        type.includes("officedocument")
    )
        return <FaFileWord className="text-5xl text-blue-600" />;

    if (
        type.includes("zip") ||
        type.includes("rar") ||
        type.includes("7z")
    )
        return <FaFileArchive className="text-5xl text-yellow-500" />;

    return <FaFileAlt className="text-5xl text-gray-500" />;
}

function formatSize(bytes) {

    if (bytes < 1024)
        return `${bytes} B`;

    if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(2)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

}

export default function FilePreviewCard({

                                            file

                                        }) {

    if (!file)
        return null;

    return (

        <div
            className="
                bg-white
                border
                rounded-2xl
                shadow-sm
                p-6
                mt-6
            "
        >

            <div className="flex gap-5 items-center">

                {getIcon(file.type)}

                <div>

                    <h2
                        className="
                            font-semibold
                            text-lg
                            break-all
                        "
                    >

                        {file.name}

                    </h2>

                    <p
                        className="text-slate-500 mt-2"
                    >

                        {formatSize(file.size)}

                    </p>

                    <p
                        className="text-slate-500"
                    >

                        {file.type || "Unknown"}

                    </p>

                </div>

            </div>

        </div>

    );

}