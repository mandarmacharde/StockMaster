import toast from "react-hot-toast";

export const showError = (msg) => toast.error(msg || "Something went wrong");
export const showSuccess = (msg) => toast.success(msg || "Success");
export const showLoading = (msg) => toast.loading(msg || "Loading...");
