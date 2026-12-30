import axios from "axios";

// Environment-based API configuration

const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_URL,
    timeout: 130000,
    headers: {
        "Content-Type": "application/json"
    }
});

// Authentication Token Management

export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common["Authorization"] =
            `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common["Authorization"];
    }
};

// Global Response Interceptor

api.interceptors.response.use(
    (response) => response,

    (error) => {
        const requestToken =
            error.config?.headers?.get?.("Authorization");

        const currentToken =
            api.defaults.headers.common["Authorization"];

        if (
            error.response?.status === 401 &&
            requestToken &&
            requestToken === currentToken
        ) {
            setAuthToken(null);

            window.dispatchEvent(
                new Event("auth:expired")
            );
        }

        return Promise.reject(error);
    }
);

// Internship Analysis

export const analyzeInternship = async (text) => {
    const response = await api.post("/analyze", {
        text
    });

    return response.data;
};

// Analysis History

export const getAnalysisHistory = async () => {
    const response = await api.get("/history");

    return response.data;
};

// Delete Analysis Report

export const deleteAnalysis = async (id) => {
    const response = await api.delete(`/history/${id}`);

    return response.data;
};

// User Registration

export const registerUser = async (name, email, password) => {
    const response = await api.post("/auth/register", {
        name,
        email,
        password
    });

    return response.data;
};

// User Login

export const loginUser = async (email, password) => {
    const response = await api.post("/auth/login", {
        email,
        password
    });

    return response.data;
};

// User Profile

export const getUserProfile = async (token) => {
    const response = await api.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};