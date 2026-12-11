
import { apiRequest } from "./apiConfig";

// Fetch employees from the API
export const getEmployees = async () => {
  try {
    const response = await apiRequest("/User/listUsers?role=3");

    if (response?.status !== true) {
      throw new Error(
        response?.message || "Failed to load employees."
      );
    }

    return Array.isArray(response.result)
      ? response.result
      : [];
  } catch (error) {
    console.error("Employee API error:", error);
    throw error;
  }
};
