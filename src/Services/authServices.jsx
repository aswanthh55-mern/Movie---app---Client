import axios from "axios";


    const API_URL = import.meta.env.VITE_BACKEND_URL;    


const API = axios.create({
  baseURL: `${API_URL}/api`,
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = token;
  return req;
});

export default API;