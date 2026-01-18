import axios from "axios";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined");
}

const api = axios.create({
    baseURL: `${API_BASE_URL}/api`,
    withCredentials: true,
});

// let accessToken: string | null = null;

// export const setAccessToken = (token: string) => {
//     accessToken = token;
//     if (typeof window !== "undefined") {
//         localStorage.setItem("accessToken", token);
//         document.cookie = `accessToken=${token}; path=/; max-age=900; samesite=lax`;
//         console.log("Access token set in localStorage and cookie",document.cookie);
//     }
// };

// export const getAccessToken = () => {
//     if (typeof window !== "undefined" && !accessToken) {
//         accessToken = localStorage.getItem("accessToken");
//     }
//     return accessToken;
// };
// api.interceptors.request.use((config) => {
//     const token = getAccessToken();
//     if (token && config.headers) {
//         config.headers["Authorization"] = `Bearer ${token}`;
//     }
//     return config;
// });

// api.interceptors.response.use(
//     (response) => response,
//     async (error) => {
//         const originalRequest = error.config;

//         if (error.response && error.response.status === 401 && !originalRequest._retry) {
//             originalRequest._retry = true;

//             try {
//                 const res = await axios.post(
//                     "http://localhost:3001/api/auth/refresh",
//                     {},
//                     { withCredentials: true }
//                 );

//                 const newAccessToken = res.data.accessToken;
//                 setAccessToken(newAccessToken);

//                 originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
//                 return api(originalRequest);
//             } catch (refreshError) {
//                 console.log("Refresh token expired or invalid, logout user");
//             }
//         }

//         return Promise.reject(error);
//     }
// );

export default api;
