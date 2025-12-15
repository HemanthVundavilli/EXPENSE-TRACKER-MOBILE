import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * ⚠️ IMPORTANT
 * - Use LAN IP or deployed URL
 * - localhost WILL NOT work on physical mobile
 */
const API_URL = "http://192.168.0.90:10000"; 
// change to your machine IP or hosted backend

const API = axios.create({
  baseURL: API_URL,
});

/**
 * Attach JWT token automatically
 */
API.interceptors.request.use(
  async (config) => {
    const user = JSON.parse(await AsyncStorage.getItem("user"));

    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ---------------- AUTH ---------------- */

export const register = (data) =>
  API.post("/auth/register", data);

export const login = (data) =>
  API.post("/auth/login", data);

/* ---------------- EXPENSES ---------------- */

export const getExpenses = () =>
  API.get("/expenses").then((res) => res.data);

export const createExpense = (data) =>
  API.post("/expenses", data).then((res) => res.data);

export const updateExpense = (id, data) =>
  API.put(`/expenses/${id}`, data).then((res) => res.data);

export const deleteExpense = (id) =>
  API.delete(`/expenses/${id}`).then((res) => res.data);

export const getMonthlySummary = (year) =>
  API.get("/expenses/summary/monthly", {
    params: { year },
  }).then((res) => res.data);

export default API;