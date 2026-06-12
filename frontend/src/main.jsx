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

        <Toaster />
        <AppRouter />

    </AuthProvider>
);