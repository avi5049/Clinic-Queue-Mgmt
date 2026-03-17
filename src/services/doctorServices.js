import { api } from "./api";

export const getTodayQueue = async () => {
    try {
        const response = await api.get("doctor/queue");
        return { 
            data: Array.isArray(response.data) ? response.data : (response.data?.data || []), 
            error: false 
        };
    } catch (err) {
        return { 
            error: true, 
            message: err.response?.data?.message || "Could not fetch queue" 
        };
    }
};