import axios from "axios";
import { env } from "../env";

export const axiosInstance = axios.create({
  baseURL: "https://graph.microsoft.com/v1.0",
  headers: {
    Authorization: `Bearer ${env.MICROSOFT_TOKEN}`,
  },
});
