import {
    createContext,
    useContext,
    useState
} from "react";

const AuthContext = createContext();

export function AuthProvider({
                                 children
                             }) {

    const [token,
        setToken] =
        useState(
            localStorage.getItem(
                "accessToken"
            )
        );

    const login = (
        accessToken
    ) => {

        localStorage.setItem(
            "accessToken",
            accessToken
        );

        setToken(
            accessToken
        );
    };

    const logout = () => {

        localStorage.removeItem(
            "accessToken"
        );

        localStorage.removeItem(
            "refreshToken"
        );

        localStorage.removeItem(
            "salt"
        );

        localStorage.removeItem(
            "email"
        );

        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                login,
                logout
            }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {

    return useContext(
        AuthContext
    );
}