import dotenv from "dotenv";

const config = dotenv.config();

export const env = {
  MICROSOFT_TOKEN: config.parsed?.MICROSOFT_TOKEN || "",
  FOLDER_TICKETS: config.parsed?.FOLDER_TICKETS || "",
  FOLDER_TICKETS_OPENED: config.parsed?.FOLDER_TICKETS_OPENED || "",
};
