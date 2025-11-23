import api from "./apiClient.js";

export const createDelivery = (data) => api.post("/deliveries/create", data);
export const validateDelivery = (id) => api.post(`/deliveries/validate/${id}`);
export const listDeliveries = () => api.get("/deliveries");
export const getDelivery = (id) => api.get(`/deliveries/${id}`);
