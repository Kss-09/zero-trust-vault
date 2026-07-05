import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import {
    FaCloudUploadAlt,
    FaLock,
    FaFileUpload
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import FilePreviewCard from "../components/upload/FilePreviewCard";

import {

    deriveKey,
    generateFileKey,
    encryptFile,
    encryptFileKey,
    computeChecksum

} from "../crypto/cryptoUtils";

import {

    uploadDocument

} from "../api/documentApi";

import PasswordModal from "../components/common/PasswordModal";

export default function UploadPage() {

    const inputRef =
        useRef(null);

    const [file, setFile] =
        useState(null);

    const [uploading, setUploading] =
        useState(false);

    const [dragging, setDragging] =
        useState(false);

    const [showPasswordModal, setShowPasswordModal] =
        useState(false);

    const navigate = useNavigate();

    function openPicker() {

        inputRef.current.click();

    }

    function onSelect(event) {

        if (
            event.target.files &&
            event.target.files.length > 0
        ) {

            setFile(
                event.target.files[0]
            );

        }

    }

    function onDrop(event) {

        event.preventDefault();

        setDragging(false);

        if (
            event.dataTransfer.files &&
            event.dataTransfer.files.length > 0
        ) {

            setFile(
                event.dataTransfer.files[0]
            );

        }

    }

    function onDragOver(event) {

        event.preventDefault();

    }

    function onDragEnter(event) {

        event.preventDefault();

        setDragging(true);

    }

    function onDragLeave(event) {

        event.preventDefault();

        setDragging(false);

    }

    async function handleUpload() {

        if (!file) {

            toast.error(
                "Select a file first."
            );

            return;

        }
        setShowPasswordModal(true);

    }
    async function uploadWithPassword(password) {

        if (!password) {

            toast.error(
                "Vault password is required."
            );

            return;

        }

        try {

            setShowPasswordModal(false);

            setUploading(true);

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
                "File uploaded successfully."
            );
            setTimeout(() => {navigate("/vault");}, 1000);

            setFile(null);

            if (inputRef.current) {

                inputRef.current.value = "";

            }

        } catch (error) {

            console.error(error);

            toast.error(
                "Upload failed."
            );

        } finally {

            setUploading(false);

        }

    }

    return (

        <>

            <Navbar />

            <div className="max-w-5xl mx-auto px-6 py-10">

                <div className="mb-10">

                    <h1 className="text-4xl font-bold">

                        Upload Document

                    </h1>

                    <p className="text-slate-500 mt-2">

                        Encrypt and securely store your files inside your vault.

                    </p>

                </div>

                <div

                    onDrop={onDrop}

                    onDragOver={onDragOver}

                    onDragEnter={onDragEnter}

                    onDragLeave={onDragLeave}

                    className={`
                        border-2
                        border-dashed
                        rounded-2xl
                        transition
                        p-12
                        text-center
                        cursor-pointer

                        ${
                        dragging
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-300 bg-white"
                    }
                    `}

                    onClick={openPicker}

                >

                    <FaCloudUploadAlt
                        className="
                            text-6xl
                            text-blue-600
                            mx-auto
                            mb-5
                        "
                    />

                    <h2 className="text-2xl font-semibold">

                        Drag & Drop your file

                    </h2>

                    <p className="text-slate-500 mt-2">

                        or click to browse

                    </p>

                    <input

                        ref={inputRef}

                        type="file"

                        hidden

                        onChange={onSelect}

                    />

                </div>

                <FilePreviewCard

                    file={file}

                />

                {

                    file && (

                        <div className="mt-8">

                            <button

                                onClick={handleUpload}

                                disabled={uploading}

                                className="
                                    w-full
                                    bg-blue-600
                                    hover:bg-blue-700
                                    disabled:bg-slate-400
                                    text-white
                                    rounded-xl
                                    py-3
                                    font-semibold
                                    flex
                                    justify-center
                                    items-center
                                    gap-3
                                    transition
                                "

                            >

                                {

                                    uploading

                                        ?

                                        <>

                                            <FaLock />

                                            Encrypting...

                                        </>

                                        :

                                        <>

                                            <FaFileUpload />

                                            Encrypt & Upload

                                        </>

                                }

                            </button>

                        </div>

                    )

                }

            </div>

            <PasswordModal

                open={showPasswordModal}

                title="Enter Vault Password"

                loading={uploading}

                onCancel={() =>
                    setShowPasswordModal(false)
                }

                onConfirm={uploadWithPassword}

            />
        </>

    );

}