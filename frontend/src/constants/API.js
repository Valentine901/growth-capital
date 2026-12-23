import axios from "axios";

export const BASE_URL = "https://growth-capital-api.onrender.com";
// export const BASE_URL = "http://localhost:8000";
export const API = axios.create({
    baseURL: BASE_URL,
    withCredentials:true
})

export const APIInvest = axios.create({
    baseURL: BASE_URL,
    withCredentials:true
})