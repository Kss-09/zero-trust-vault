import { useEffect, useMemo, useState } from "react";

import {
    FaDatabase,
    FaFileAlt,
    FaClock,
    FaCloudUploadAlt
} from "react-icons/fa";

import Navbar from "../components/Navbar";

import SearchBar from "../components/dashboard/SearchBar";
import FileCard from "../components/dashboard/FileCard";
import StatCard from "../components/dashboard/StatCard";

import Spinner from "../components/ui/Spinner";
import EmptyState from "../components/ui/EmptyState";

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
import PasswordModal from "../components/common/PasswordModal";
import toast from "react-hot-toast";

export default function VaultPage() {

    const [documents, setDocuments] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [sort, setSort] =
        useState("newest");

    const [showPasswordModal, setShowPasswordModal] =
        useState(false);

    const [selectedDocument, setSelectedDocument] =
        useState(null);

    useEffect(() => {

        async function fetchDocuments() {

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

                console.error(error);

            } finally {

                setLoading(false);

            }

        }

        fetchDocuments();

    }, []);

    async function refreshDocuments() {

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

            console.error(error);

        }

    }

    const filteredDocuments =
        useMemo(() => {

            let filtered =
                [...documents];

            if (search.trim()) {

                filtered =
                    filtered.filter(doc =>
                        doc.fileName
                            .toLowerCase()
                            .includes(
                                search.toLowerCase()
                            )
                    );

            }

            switch (sort) {

                case "name":

                    filtered.sort(
                        (a, b) =>
                            a.fileName.localeCompare(
                                b.fileName
                            )
                    );

                    break;

                case "size":

                    filtered.sort(
                        (a, b) =>
                            b.fileSizeBytes -
                            a.fileSizeBytes
                    );

                    break;

                case "oldest":

                    filtered.sort(
                        (a, b) =>
                            new Date(a.createdAt) -
                            new Date(b.createdAt)
                    );

                    break;

                default:

                    filtered.sort(
                        (a, b) =>
                            new Date(b.createdAt) -
                            new Date(a.createdAt)
                    );

            }

            return filtered;

        }, [
            documents,
            search,
            sort
        ]);

    const totalStorage =
        useMemo(() => {

            return documents.reduce(

                (total, doc) =>
                    total + doc.fileSizeBytes,

                0

            );

        }, [documents]);

    const todayUploads =
        useMemo(() => {

            const today =
                new Date().toDateString();

            return documents.filter(

                doc =>
                    new Date(
                        doc.createdAt
                    ).toDateString() === today

            ).length;

        }, [documents]);

    const recentUpload =

        documents.length > 0

            ? documents[0].fileName

            : "-";

    function formatStorage(bytes) {

        if (bytes < 1024)
            return `${bytes} B`;

        if (bytes < 1024 * 1024)
            return `${(bytes / 1024).toFixed(2)} KB`;

        if (bytes < 1024 * 1024 * 1024)
            return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

        return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;

    }

    async function handleDownload(document) {
        setSelectedDocument(document);

        setShowPasswordModal(true);

        return;
    }

    async function downloadWithPassword(password){
        if(!password || !selectedDocument) {
            return;
        }

        try{
            setShowPasswordModal(false);

            const salt =
                localStorage.getItem("salt");

            const token =
                localStorage.getItem("accessToken");

            const metadata =
                await getMetadata(
                    document.id,
                    token
                );

            const encryptedBytes =
                await downloadDocument(
                    document.id,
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

            console.error(error);
            toast.error("Failed to decrypt file.");
        }

    }

    async function handleDelete(id) {

        toast((t) => (

            <div className="flex flex-col gap-3">

                <p>Delete this document?</p>

                <div className="flex gap-2">

                    <button
                        onClick={async () => {

                            toast.dismiss(t.id);

                            try {

                                const token =
                                    localStorage.getItem("accessToken");

                                await deleteDocument(id, token);

                                await refreshDocuments();

                            } catch (error) {

                                console.error(error);

                            }

                        }}
                        className="bg-red-600 text-white px-3 py-1 rounded">

                        Delete

                    </button>

                    <button
                        onClick={() => toast.dismiss(t.id)}
                        className="border px-3 py-1 rounded">

                        Cancel

                    </button>

                </div>

            </div>

        ));

    }

    if (loading) {

        return (

            <>
                <Navbar />

                <div className="max-w-7xl mx-auto px-6 py-10">

                    <Spinner
                        text="Loading your secure vault..."
                    />

                </div>

            </>

        );

    }

    return (

        <>
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 py-8">

                <div className="mb-10">

                    <h1 className="text-4xl font-bold text-slate-900">

                        My Vault

                    </h1>

                    <p className="text-slate-500 mt-2">

                        Securely manage your encrypted documents.

                    </p>

                </div>

                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-4
                        gap-6
                        mb-8
                    "
                >

                    <StatCard
                        title="Files"
                        value={documents.length}
                        icon={<FaFileAlt />}
                        color="bg-blue-100 text-blue-600"
                    />

                    <StatCard
                        title="Storage Used"
                        value={formatStorage(totalStorage)}
                        icon={<FaDatabase />}
                        color="bg-green-100 text-green-600"
                    />

                    <StatCard
                        title="Today's Uploads"
                        value={todayUploads}
                        icon={<FaCloudUploadAlt />}
                        color="bg-yellow-100 text-yellow-600"
                    />

                    <StatCard
                        title="Recent Upload"
                        value={
                            recentUpload.length > 20
                                ? recentUpload.substring(0, 20) + "..."
                                : recentUpload
                        }
                        icon={<FaClock />}
                        color="bg-purple-100 text-purple-600"
                    />

                </div>

                <div className="mb-8">

                    <SearchBar
                        search={search}
                        setSearch={setSearch}
                        sort={sort}
                        setSort={setSort}
                    />

                </div>

                {

                    documents.length === 0 ? (

                        <EmptyState />

                    ) : filteredDocuments.length === 0 ? (

                        <div
                            className="
                bg-white
                border
                rounded-2xl
                p-10
                text-center
            "
                        >

                            <h2
                                className="
                    text-2xl
                    font-semibold
                "
                            >

                                No matching documents

                            </h2>

                            <p className="text-slate-500 mt-2">

                                Try another search keyword.

                            </p>

                        </div>

                    ) : (

                        <div
                            className="
                grid
                grid-cols-1
                md:grid-cols-2
                xl:grid-cols-3
                gap-6
            "
                        >

                            {

                                filteredDocuments.map(

                                    (document) => (

                                        <FileCard

                                            key={document.id}

                                            document={document}

                                            onDownload={handleDownload}

                                            onDelete={handleDelete}

                                        />

                                    )

                                )

                            }

                        </div>

                    )

                }

            </div>
            <PasswordModal

                open={showPasswordModal}

                title="Enter Vault Password"

                loading={false}

                onCancel={() =>
                    setShowPasswordModal(false)
                }

                onConfirm={downloadWithPassword}

            />
        </>

    );

}