import api from "./apiClient.js";

export const createAdjustment = (data) => api.post("/adjustments/create", data);
export const listAdjustments = () => api.get("/adjustments");
