import axios from "axios";
import { backendURL } from "./consts";

export const apiClient = axios.create({
  baseURL: backendURL,
});
