import axios from "axios";

const baseURL =
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.REACT_APP_API_BASE_URL ||
    "http://localhost:4000";

const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("raven_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
