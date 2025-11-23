import api from "./apiClient.js";

export const listActivity = () => api.get("/activity");
