import api from "./apiClient.js";

export const listLocations = (params) => api.get("/locations", { params });
export const createLocation = (data) => api.post("/locations", data);
export const getLocation = (id) => api.get(`/locations/${id}`);
