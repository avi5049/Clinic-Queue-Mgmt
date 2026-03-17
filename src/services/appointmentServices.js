import { api } from "./api";

export const bookAppointment = async (appointmentData) => {
    try {
        const response = await api.post("/appointments", appointmentData);
        return { data: response.data, error: false };
    } catch (err) {
        console.error("Post Error:", err.response);
        return { error: true, message: err.response?.data?.message || "Booking failed" };
    }
};

export const getMyAppointments = async () => {
    try {
        const response = await api.get("/appointments/my");
        return { data: response.data, error: false };
    } catch (err) {
        return { error: true, message: err.response?.data?.message || "Fetch failed" };
    }
};

export const getAppointmentDetails = async (id) => {
    try {
        const response = await api.get(`/appointments"${id}`);
        return { data: response.data, error: false };
    } catch (err) {
        return { error: true, message: err.response?.data?.message || "Details not found" };
    }
};