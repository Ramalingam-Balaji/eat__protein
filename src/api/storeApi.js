
// import { API_BASE_URL } from "./apiConfig";

// const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";

// /**
//  * Upload an image for an already-created store.
//  */
// export const uploadStoreImage = async (storeId, file) => {
//   if (!storeId) {
//     throw new Error("Store ID is required for image upload.");
//   }

//   if (!file) {
//     throw new Error("Please select a store image.");
//   }

//   if (!API_BASE_URL || !API_ACCESS_KEY) {
//     throw new Error("API configuration is missing.");
//   }

//   const formData = new FormData();

//   formData.append("id", String(storeId));
//   formData.append("file", file);

//   const response = await fetch(
//     `${API_BASE_URL}/Store/imageUpload`,
//     {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "api-access-key": API_ACCESS_KEY,
//       },
//       body: formData,
//     }
//   );

//   const responseText = await response.text();

//   let result;

//   try {
//     result = responseText ? JSON.parse(responseText) : {};
//   } catch {
//     throw new Error(
//       "Image upload API returned an invalid response."
//     );
//   }

//   if (!response.ok || result?.status === false) {
//     throw new Error(
//       result?.message ||
//       result?.msg ||
//       `Image upload failed (${response.status}).`
//     );
//   }

//   return result;
// };



import { API_BASE_URL } from "./apiConfig";

const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";

/**
 * Upload an image for an existing store.
 * API: POST /Store/imageUpload
 * Body: multipart/form-data
 * Fields: id, file
 */
export const uploadStoreImage = async (storeId, file) => {
  if (!storeId) {
    throw new Error("Store ID is required.");
  }

  if (!file) {
    throw new Error("Please select a store image.");
  }

  if (!API_BASE_URL) {
    throw new Error("API base URL is not configured.");
  }

  if (!API_ACCESS_KEY) {
    throw new Error("API access key is missing.");
  }

  const formData = new FormData();

  formData.append("id", String(storeId));
  formData.append("file", file);

  const response = await fetch(
    `${API_BASE_URL}/Store/imageUpload`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "api-access-key": API_ACCESS_KEY,
      },
      body: formData,
    }
  );

  const responseText = await response.text();

  let result;

  try {
    result = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error(
      "Image upload API returned an invalid JSON response."
    );
  }

  if (!response.ok || result?.status === false) {
    throw new Error(
      result?.message ||
      result?.msg ||
      `Image upload failed (${response.status}).`
    );
  }

  return result;
};
