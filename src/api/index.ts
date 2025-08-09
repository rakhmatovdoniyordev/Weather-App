// src/shared/lib/request.ts
import axios from "axios"

const API_KEY = "f162c9451cdd6a4ed6da64747abdf2e0" // bu yerga haqiqiy API KEY ni yozing

const request = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
})

// Agar siz umumiy har bir so‘rovga appid qo‘shmoqchi bo‘lsangiz:
request.interceptors.request.use((config) => {
  if (!config.params) {
    config.params = {}
  }
  config.params.appid = API_KEY
  config.params.units = "metric" // optional: Selsiy uchun
  return config
})

export { request }
