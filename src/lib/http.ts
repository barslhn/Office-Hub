import axios from "axios";
import { ConfigService } from "@/config/ConfigService";

export const http = axios.create({
  baseURL: ConfigService.apiBaseUrl(),
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
