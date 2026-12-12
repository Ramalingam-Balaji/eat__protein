// import franchiseOwners from "../data/franchiseOwners";

// // Simulates an API response using the separate data file.
// // Replace this function with fetch() when your backend API is available.
// export const getFranchiseOwners = async () => {
//   try {
//     return franchiseOwners;
//   } catch (error) {
//     console.error("Failed to fetch franchise owners:", error);
//     throw error;
//   }
// };


// import { apiRequest } from "./apiConfig";

// export const getFranchiseOwners = async (latitude, longitude) => {
//   try {
//     if (!latitude || !longitude) {
//       throw new Error("Location coordinates are required.");
//     }

//     const params = new URLSearchParams({
//       lat: String(latitude),
//       lng: String(longitude),
//       roleId: "9",
//     });

//     const response = await apiRequest(
//       `/user/getNearbyUsers?${params.toString()}`
//     );

//     if (response.status !== true) {
//       throw new Error(
//         response.message || "Failed to load franchise owners."
//       );
//     }

//     return response.result || [];
//   } catch (error) {
//     console.error("Franchise API error:", error);
//     throw error;
//   }
// };



import { apiRequest } from "./apiConfig";

export const getFranchiseOwners = async (latitude, longitude) => {
  try {
    // Check that both coordinates are provided.
    if (
      latitude === "" ||
      longitude === "" ||
      latitude == null ||
      longitude == null
    ) {
      throw new Error("Location coordinates are required.");
    }

    const params = new URLSearchParams({
      lat: String(latitude),
      lng: String(longitude),
      roleId: "9",
    });

    const response = await apiRequest(
      `/user/getNearbyUsers?${params.toString()}`
    );

    if (response?.status !== true) {
      throw new Error(
        response?.message || "Failed to load franchise owners."
      );
    }

    return Array.isArray(response.result) ? response.result : [];
  } catch (error) {
    console.error("Franchise API error:", error);
    throw error;
  }
};

// All franchise owners (role 9) with their city and coordinates. Used to find
// the nearest franchise when there is none close to the store. The list is
// small and changes rarely, so it is loaded once per page visit.
let allFranchiseOwnersPromise = null;

export const getAllFranchiseOwners = () => {
  if (!allFranchiseOwnersPromise) {
    allFranchiseOwnersPromise = apiRequest("/User/listUsers?role=9")
      .then((response) =>
        Array.isArray(response?.result) ? response.result : []
      )
      .catch((error) => {
        allFranchiseOwnersPromise = null; // allow a retry next time
        console.error("Franchise list API error:", error);
        throw error;
      });
  }
  return allFranchiseOwnersPromise;
};
