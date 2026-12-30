import { createContext, useContext, useState, useEffect } from "react";
import { loginUser, setAuthToken } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const handleSessionExpired = () => {
            setAuthToken(null);
            setUser(null);
        };

        window.addEventListener("auth:expired", handleSessionExpired);

        return () => {
            window.removeEventListener("auth:expired", handleSessionExpired);
        };
    }, []);

    const login = async (email, password) => {
        const data = await loginUser(email, password);

        setAuthToken(data.token);
        setUser(data.user);

        return data;
    };

    const logout = () => {
        setAuthToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: Boolean(user)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};