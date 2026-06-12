import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import axios from "axios";

export default function MfaSetupPage() {

    const [qrUrl,
        setQrUrl] =
        useState("");

    useEffect(() => {

        loadQr();

    }, []);

    async function loadQr() {

        const token =
            localStorage.getItem(
                "accessToken"
            );

        const response =
            await axios.get(
                "http://localhost:8080/api/auth/mfa/setup",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        setQrUrl(
            response.data.qrUrl
        );
    }

    return (

        <div className="p-8">

            <h1
                className="text-2xl font-bold mb-4">
                Setup MFA
            </h1>

            {qrUrl && (
                <QRCodeCanvas
                    value={qrUrl}
                />
            )}

        </div>
    );
}