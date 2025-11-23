import axios from "axios";

interface LoginResponse {
    token: string;
    user: {
        id: string;
        email: string;
    };
}

export const loginUser = async (email: string, password: string) => {
    try {
        // Note: removed the leading slash since baseURL is already set
        const res = await axios.post<LoginResponse>("auth/login", { email, password });
        return res.data;
    } catch (error: any) {
        // Network or connection errors
        if (!error.response) {
            throw new Error("Cannot connect to server. Please check your internet connection.");
        }

        // Server errors
        const errorMessage = error.response?.data?.message || "Login failed";
        console.error("Login error:", error.response?.data);
        throw new Error(errorMessage);
    }
};