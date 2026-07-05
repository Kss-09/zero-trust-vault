import { useState } from "react";
//import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
    deriveKey,
    generateFileKey,
    encryptFile,
    encryptFileKey,
    computeChecksum
} from "../crypto/cryptoUtils";

import { uploadDocument } from "../api/documentApi";

import Navbar from "../components/Navbar";

export default function UploadPage() {

    //const navigate = useNavigate();

    const [file, setFile] =
        useState(null);

    const [uploading,
        setUploading] =
        useState(false);

    async function handleUpload() {

        if (!file) {

            toast.error(
                "Select a file"
            );

            return;
        }

        try {

            setUploading(
                true
            );

            const password =
                prompt(
                    "Enter vault password"
                );

            if (!password) {

                setUploading(
                    false
                );

                return;
            }

            const salt =
                localStorage.getItem(
                    "salt"
                );

            const accessToken =
                localStorage.getItem(
                    "accessToken"
                );

            const derivedKey =
                await deriveKey(
                    password,
                    salt
                );

            const fileKey =
                await generateFileKey();

            const encryptedFile =
                await encryptFile(
                    file,
                    fileKey
                );

            const checksum =
                await computeChecksum(
                    encryptedFile.encryptedData
                );

            const encryptedKey =
                await encryptFileKey(
                    fileKey,
                    derivedKey
                );

            const encryptedBlob =
                new Blob([
                    encryptedFile.encryptedData
                ]);

            const formData =
                new FormData();

            formData.append(
                "file",
                encryptedBlob,
                file.name
            );

            formData.append(
                "encryptedAesKey",
                encryptedKey.encryptedKey
            );

            formData.append(
                "keyIv",
                encryptedKey.keyIv
            );

            formData.append(
                "iv",
                encryptedFile.iv
            );

            formData.append(
                "checksum",
                checksum
            );

            formData.append(
                "fileName",
                file.name
            );

            formData.append(
                "mimeType",
                file.type
            );

            await uploadDocument(
                formData,
                accessToken
            );

            toast.success(
                "File uploaded"
            );

            setFile(null);

        } catch (error) {
            console.error(error);
            console.error(error.response);
            console.error(error.response?.data);
            toast.error("Upload failed");
        } finally {

            setUploading(
                false
            );
        }
    }

    return (

        <>
            <Navbar />

            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-3xl font-bold mb-6">

                    Upload File

                </h1>

                <div className="rounded-2xl border bg-white shadow-sm hover:shadow-lg transition duration-300 p-6">

                    <input
                        type="file"
                        onChange={(e) =>
                            setFile(
                                e.target.files[0]
                            )
                        }
                    />

                    <button
                        onClick={handleUpload}
                        disabled={uploading}
                        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-2.5 font-medium transition">

                        {
                            uploading
                                ? "Uploading..."
                                : "Upload"
                        }

                    </button>

                </div>

            </div>
        </>
    );
}