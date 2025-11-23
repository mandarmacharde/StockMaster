import api from "./apiClient.js";

export const stockByProduct = (id) => api.get(`/stock/product/${id}`);
export const stockByLocation = (id) => api.get(`/stock/location/${id}`);
export const stockByWarehouse = (id) => api.get(`/stock/warehouse/${id}`);
export const lowStock = () => api.get(`/stock/low`);
