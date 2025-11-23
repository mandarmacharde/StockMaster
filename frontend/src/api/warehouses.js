import api from "./apiClient.js";

export const listWarehouses = () => api.get("/warehouses");
export const createWarehouse = (data) => api.post("/warehouses", data);
export const getWarehouse = (id) => api.get(`/warehouses/${id}`);

