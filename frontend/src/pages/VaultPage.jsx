import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import {
    deriveKey,
    decryptFileKey,
    decryptFile,
    saveFile
} from "../crypto/cryptoUtils";

import {
    getDocuments,
    getMetadata,
    downloadDocument,
    deleteDocument
} from "../api/documentApi";
import toast from "react-hot-toast";

export default function VaultPage() {

    const [documents, setDocuments] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        async function loadDocuments() {

            try {

                const token =
                    localStorage.getItem(
                        "accessToken"
                    );

                const data =
                    await getDocuments(
                        token
                    );

                setDocuments(
                    data.content || []
                );

            } catch (error) {

                console.error(
                    error
                );

            } finally {

                setLoading(
                    false
                );
            }
        }

        loadDocuments();

    }, []);

    async function refreshDocuments() {

        const token =
            localStorage.getItem(
                "accessToken"
            );

        const data =
            await getDocuments(
                token
            );

        setDocuments(
            data.content || []
        );
    }

    async function handleDownload(
        doc
    ) {

        try {

            const password =
                prompt(
                    "Enter your vault password"
                );

            if (!password) {
                return;
            }

            const salt =
                localStorage.getItem(
                    "salt"
                );

            const token =
                localStorage.getItem(
                    "accessToken"
                );

            const metadata =
                await getMetadata(
                    doc.id,
                    token
                );

            const encryptedBytes =
                await downloadDocument(
                    doc.id,
                    token
                );

            const derivedKey =
                await deriveKey(
                    password,
                    salt
                );

            const fileKey =
                await decryptFileKey(
                    metadata.encryptedAesKey,
                    metadata.keyIv,
                    derivedKey
                );

            const decrypted =
                await decryptFile(
                    encryptedBytes,
                    fileKey,
                    metadata.iv
                );

            await saveFile(
                decrypted,
                metadata.fileName,
                metadata.mimeType
            );

        } catch (error) {

            console.error(
                error
            );

            toast.error(
                "Failed to decrypt file"
            );
        }
    }

    async function handleDelete(
        id
    ) {

        const confirmDelete =
            window.confirm(
                "Delete this document?"
            );

        if (!confirmDelete) {
            return;
        }

        try {

            const token =
                localStorage.getItem(
                    "accessToken"
                );

            await deleteDocument(
                id,
                token
            );

            await refreshDocuments();

        } catch (error) {

            console.error(
                error
            );

            toast.error(
                "Delete failed"
            );
        }
    }

    return (

        <>
            <Navbar />

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex justify-between items-center mb-8">

                    <h1 className="text-3xl font-bold">
                        My Vault
                    </h1>

                </div>

                {loading && (

                    <div>
                        Loading...
                    </div>

                )}

                {!loading &&
                    documents.length === 0 && (

                        <div className="rounded-2xl border bg-white shadow-sm hover:shadow-lg transition duration-300 p-6 text-center">

                            No documents uploaded yet.

                        </div>

                    )}

                <div className="grid gap-4">

                    {documents.map(
                        (doc) => (

                            <div
                                key={doc.id}
                                className="
                                border
                                rounded-lg
                                p-4
                                shadow-sm
                                flex
                                justify-between
                                items-center">

                                <div>

                                    <h2 className="font-semibold">

                                        {doc.fileName}

                                    </h2>

                                    <p className="text-sm text-gray-500">

                                        Size:
                                        {" "}
                                        {doc.fileSizeBytes}
                                        {" "}
                                        bytes

                                    </p>

                                    <p className="text-sm text-gray-500">

                                        Uploaded:
                                        {" "}
                                        {
                                            new Date(
                                                doc.createdAt
                                            ).toLocaleString()
                                        }

                                    </p>

                                </div>

                                <div className="flex gap-2">

                                    <button
                                        onClick={() =>
                                            handleDownload(
                                                doc
                                            )
                                        }
                                        className="border hover:bg-gray-100 rounded-xl px-5 py-2.5 transition">

                                        Download

                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(
                                                doc.id
                                            )
                                        }
                                        className="bg-red-600 hover:bg-blue-700 text-white rounded-xl px-5 py-2.5 font-medium transition">

                                        Delete

                                    </button>

                                </div>

                            </div>

                        )
                    )}

                </div>

            </div>

        </>
    );
}