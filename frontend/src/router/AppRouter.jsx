import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
}
    from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import MfaPage from "../pages/MfaPage";
import VaultPage from "../pages/VaultPage";
import UploadPage from "../pages/UploadPage";
import NotFoundPage from "../pages/NotFoundPage";
import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRouter() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                        />
                    }
                />

                <Route
                    path="/login"
                    element={
                        <LoginPage />
                    }
                />

                <Route
                    path="/register"
                    element={
                        <RegisterPage />
                    }
                />

                <Route
                    path="/mfa"
                    element={
                        <MfaPage />
                    }
                />

                <Route
                    path="/vault"
                    element={
                        <ProtectedRoute>

                            <VaultPage />

                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/upload"
                    element={
                        <ProtectedRoute>

                            <UploadPage />

                        </ProtectedRoute>
                    }
                />

                <Route

                    path="*"

                    element={
                        <NotFoundPage />
                    }

                />

            </Routes>

        </BrowserRouter>
    );
}