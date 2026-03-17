import { api } from "./api";


export const getDailyQueue = async () => {
    try {
        const response = await api.get("/queue");
        return { 
            data: Array.isArray(response.data) ? response.data : (response.data?.data || []), 
            error: false 
        };
    } catch (err) {
        return { error: true, message: err.response?.data?.message || "Failed to fetch queue" };
    }
};

export const updateQueueStatus = async (id, status) => {
    try {
        const response = await api.patch("queue/${id}", { status });
        return { data: response.data, error: false };
    } catch (err) {
        return { error: true, message: err.response?.data?.message || "Update failed" };
    }
};