import { useEffect, useState } from "react";

import {
    FaLock,
    FaTimes
} from "react-icons/fa";

export default function PasswordModal({

                                          open,

                                          title,

                                          loading,

                                          onCancel,

                                          onConfirm

                                      }) {

    const [password, setPassword] =
        useState("");

    useEffect(() => {

        if (open) {

            setPassword("");

        }

    }, [open]);

    if (!open) {

        return null;

    }

    return (

        <div
            className="
                fixed
                inset-0
                bg-black/40
                flex
                items-center
                justify-center
                z-50
            "
        >

            <div
                className="
                    bg-white
                    rounded-2xl
                    shadow-xl
                    w-full
                    max-w-md
                    p-6
                "
            >

                <div
                    className="
                        flex
                        justify-between
                        items-center
                        mb-6
                    "
                >

                    <h2
                        className="
                            text-2xl
                            font-bold
                        "
                    >

                        {title}

                    </h2>

                    <button
                        onClick={onCancel}
                    >

                        <FaTimes />

                    </button>

                </div>

                <div className="relative">

                    <FaLock
                        className="
                            absolute
                            left-4
                            top-4
                            text-slate-400
                        "
                    />

                    <input

                        type="password"

                        value={password}

                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }

                        placeholder="Vault Password"

                        className="
                            w-full
                            rounded-xl
                            border
                            py-3
                            pl-12
                            pr-4
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "

                    />

                </div>

                <div
                    className="
                        flex
                        justify-end
                        gap-3
                        mt-8
                    "
                >

                    <button

                        onClick={onCancel}

                        className="
                            border
                            rounded-xl
                            px-5
                            py-2.5
                            hover:bg-slate-100
                        "

                    >

                        Cancel

                    </button>

                    <button

                        disabled={loading}

                        onClick={() =>
                            onConfirm(password)
                        }

                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            disabled:bg-slate-400
                            text-white
                            rounded-xl
                            px-5
                            py-2.5
                        "

                    >

                        {

                            loading

                                ?

                                "Please wait..."

                                :

                                "Continue"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}