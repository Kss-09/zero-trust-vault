export function bytesToBase64(bytes) {
    return btoa(
        String.fromCharCode(...bytes)
    );
}

export function base64ToBytes(base64) {
    return Uint8Array.from(
        atob(base64),
        c => c.charCodeAt(0)
    );
}

export async function deriveKey(
    password,
    salt
) {

    const encoder =
        new TextEncoder();

    const baseKey =
        await crypto.subtle.importKey(
            "raw",
            encoder.encode(password),
            "PBKDF2",
            false,
            ["deriveKey"]
        );

    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: base64ToBytes(salt),
            iterations: 310000,
            hash: "SHA-256"
        },
        baseKey,
        {
            name: "AES-GCM",
            length: 256
        },
        false,
        ["encrypt", "decrypt"]
    );
}

export async function computeChecksum(
    arrayBuffer
) {

    const hash =
        await crypto.subtle.digest(
            "SHA-256",
            arrayBuffer
        );

    return bytesToBase64(
        new Uint8Array(hash)
    );
}

export async function generateFileKey() {

    return crypto.subtle.generateKey(
        {
            name: "AES-GCM",
            length: 256
        },
        true,
        ["encrypt", "decrypt"]
    );
}

export async function exportKey(
    key
) {

    const raw =
        await crypto.subtle.exportKey(
            "raw",
            key
        );

    return new Uint8Array(raw);
}

export async function encryptFileKey(
    fileKey,
    derivedKey
) {

    const rawFileKey =
        await exportKey(fileKey);

    const iv =
        crypto.getRandomValues(
            new Uint8Array(12)
        );

    const encrypted =
        await crypto.subtle.encrypt(
            {
                name: "AES-GCM",
                iv
            },
            derivedKey,
            rawFileKey
        );

    return {
        encryptedKey:
            bytesToBase64(
                new Uint8Array(
                    encrypted
                )
            ),

        keyIv:
            bytesToBase64(iv)
    };
}

export async function decryptFileKey(
    encryptedKey,
    keyIv,
    derivedKey
) {

    const decrypted =
        await crypto.subtle.decrypt(
            {
                name: "AES-GCM",
                iv: base64ToBytes(keyIv)
            },
            derivedKey,
            base64ToBytes(
                encryptedKey
            )
        );

    return importFileKey(
        decrypted
    );
}
export async function encryptFile(
    file,
    fileKey
) {

    const fileBuffer =
        await file.arrayBuffer();

    const iv =
        crypto.getRandomValues(
            new Uint8Array(12)
        );

    const encrypted =
        await crypto.subtle.encrypt(
            {
                name: "AES-GCM",
                iv
            },
            fileKey,
            fileBuffer
        );

    return {
        encryptedData: encrypted,
        iv: bytesToBase64(iv)
    };
}

export async function decryptFile(
    encryptedBuffer,
    fileKey,
    ivBase64
) {

    const iv =
        base64ToBytes(ivBase64);

    return crypto.subtle.decrypt(
        {
            name: "AES-GCM",
            iv
        },
        fileKey,
        encryptedBuffer
    );
}

export async function importFileKey(
    rawKeyBytes
) {

    return crypto.subtle.importKey(
        "raw",
        rawKeyBytes,
        {
            name: "AES-GCM"
        },
        true,
        ["encrypt", "decrypt"]
    );
}

export async function saveDecryptedFile(
    decryptedBuffer,
    fileName,
    mimeType
) {

    const blob =
        new Blob(
            [decryptedBuffer],
            { type: mimeType }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;
    link.download = fileName;

    link.click();

    URL.revokeObjectURL(url);
}

export async function saveFile(
    buffer,
    fileName,
    mimeType
) {

    const blob =
        new Blob(
            [buffer],
            {
                type: mimeType
            }
        );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;
    link.download = fileName;

    link.click();

    URL.revokeObjectURL(url);
}