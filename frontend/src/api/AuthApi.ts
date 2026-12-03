import type { AuthResponse } from "../types/Auth"
import type { CreateAccountFormValues, LoginFormValues } from "../types/Form"
import apiClient from "./apiClient"

export const loginUser = async (loginData: LoginFormValues): Promise<AuthResponse> => {
    try {
        const response = await apiClient.post("/auth/login", loginData);
        return response.data;
    }
    catch (err) {
        throw err
    }
}

export const registerUser = async (userData: CreateAccountFormValues): Promise<AuthResponse> => {
    try {
        const response = await apiClient.post("/auth/register", userData);
        return response.data;
    }
    catch (err) {
        throw err
    }
}

export const logoutUser = async () => {
    try {
        const response = await apiClient.delete("/auth/logout");
        return response.data;
    }
    catch (err) {
        throw err
    }

}

