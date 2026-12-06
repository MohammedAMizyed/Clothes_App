import axios from "axios"
import i18n from "./i18n"

// Set VITE_API_URL in a .env file to use another backend (local or a new deploy).
const API_URL =
  import.meta.env.VITE_API_URL ?? "https://e-commerc-api-xtc1.onrender.com/api/v1"

export const api = axios.create({
  baseURL: API_URL,
  timeout: 20000,
})

api.interceptors.request.use((config) => {
  config.headers["Accept-Language"] = i18n.language

  const accessToken = window.localStorage.getItem("accessToken")
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})
