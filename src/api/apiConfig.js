// export const API_BASE_URL = (
//   import.meta.env.VITE_API_BASE_URL ||
//   "https://testapi.eatprotein.in"
// ).replace(/\/$/, "");

// // API access key must be supplied through
// // a secure backend proxy, not exposed in production frontend code.
// export async function apiRequest(endpoint, options = {}) {
//   const response = await fetch(
//     `${API_BASE_URL}${endpoint}`,
//     {
//       ...options,
//       headers: {
//         Accept: "application/json",
//         ...options.headers,
//       },
//     }
//   );

//   const data = await response.json();

//   if (!response.ok) {
//     throw new Error(
//       data?.message || `API Error: ${response.status}`
//     );
//   }

//   return data;
// }




export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://api.eatprotein.in"
).replace(/\/$/, "");

const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";

export async function apiRequest(endpoint, options = {}) {
  const headers = {
    Accept: "application/json",
    ...(API_ACCESS_KEY
      ? { "api-access-key": API_ACCESS_KEY }
      : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const responseText = await response.text();

  let data = {};

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error("API returned an invalid JSON response.");
  }

  if (!response.ok) {
    throw new Error(
      data?.message || `API Error: ${response.status}`
    );
  }

  if (data?.status === false) {
    throw new Error(data?.message || "API request failed.");
  }

  return data;
}
