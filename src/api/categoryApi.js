import { apiRequest } from "./apiConfig";

export const getCategories = async () => {
  const response = await apiRequest("/Category/list");

  if (response.status !== true) {
    throw new Error(
      response.message || "Unable to load categories"
    );
  }

  return response.result;
};