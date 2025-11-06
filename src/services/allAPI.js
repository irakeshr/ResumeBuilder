import { commonAPI } from "./CommonAPI";
import { serverURL } from "./serverURL";

export const addToResume = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/resumes`, reqBody);
};
export const addToHistory = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/history`, reqBody);
};
export const getHistory = async () => {
  return await commonAPI("GET", `${serverURL}/history`, "");
};
export const deleteHistory = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/history/${id}`, {});
};
export const getAHistoryAPI = async (id) => {
  return await commonAPI("GET", `${serverURL}/history/${id}`, {});
};