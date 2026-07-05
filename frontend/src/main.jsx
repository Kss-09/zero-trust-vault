import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import AppRouter from "./router/AppRouter";

import { AuthProvider } from "./context/AuthContext";

import "./index.css";

ReactDOM.createRoot(
    document.getElementById(
        "root"
    )
).render(

    <AuthProvider>

        <Toaster

            position="top-right"

            reverseOrder={false}

            gutter={12}

            toastOptions={{

                duration: 3000,

                style: {

                    borderRadius: "14px",

                    background: "#ffffff",

                    color: "#0f172a",

                    border: "1px solid #e2e8f0",

                    padding: "16px"

                },

                success: {

                    iconTheme: {

                        primary: "#16a34a",

                        secondary: "#ffffff"

                    }

                },

                error: {

                    iconTheme: {

                        primary: "#dc2626",

                        secondary: "#ffffff"

                    }

                }

            }}

        />
        <AppRouter />

    </AuthProvider>
);