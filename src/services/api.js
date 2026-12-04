import axios from "axios"

const baseURL = import.meta.env.VITE_API_URL

console.log("baseURL:", baseURL)

if (!baseURL) {
    throw new Error("VITE_API_URL must be set in the frontend environment.")
}

export const api = axios.create({
    baseURL,
    withCredentials: true,
})
