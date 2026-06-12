import { useState } from "react";

import {
    deriveKey,
    generateFileKey,
    encryptFile,
    computeChecksum,
    encryptFileKey
} from "../crypto/cryptoUtils";

export default function TestCryptoPage() {

    const [result, setResult] =
        useState(null);

    async function test(event) {

        const file =
            event.target.files[0];

        if (!file) return;

        const derivedKey =
            await deriveKey(
                "Password@123",
                "c2FtcGxlLXNhbHQ="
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

        console.log(
            encryptedFile,
            checksum,
            encryptedKey
        );

        setResult({
            size:
            encryptedFile
                .encryptedData.byteLength,
            checksum
        });
    }

    return (
        <div className="p-10">

            <input
                type="file"
                onChange={test}
            />

            {result && (

                <div className="mt-4">

                    <p>
                        Encrypted Size:
                        {result.size}
                    </p>

                    <p>
                        Checksum:
                        {result.checksum}
                    </p>

                </div>
            )}

        </div>
    );
}