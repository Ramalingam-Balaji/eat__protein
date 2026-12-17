
// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Store,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   ImagePlus,
//   Upload,
//   X,
// } from "lucide-react";

// import {
//   APIProvider,
//   APILoadingStatus,
//   AdvancedMarker,
//   Map as GoogleMap,
//   Pin,
//   useApiLoadingStatus,
//   useMap as useGoogleMap,
//   useMapsLibrary,
// } from "@vis.gl/react-google-maps";

// import {
//   MapContainer,
//   Marker,
//   TileLayer,
//   useMap as useLeafletMap,
//   useMapEvents,
// } from "react-leaflet";

// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// import { API_BASE_URL } from "../api/apiConfig";
// import { getFranchiseOwners } from "../api/franchiseOwnerApi";
// import { uploadStoreImage } from "../api/storeApi";

// const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";
// const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

// const DEFAULT_CENTER = { lat: 20.5937, lng: 78.9629 };
// const DEFAULT_ZOOM = 5;

// const markerIcon = L.icon({
//   iconUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
//   iconRetinaUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
//   shadowUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });

// const initialForm = {
//   storeName: "",
//   ownerName: "",
//   email: "",
//   phoneOne: "",
//   sectionId: "",
//   address: "",
//   city: "",
//   landmark: "",
//   radius: "5",
//   dCharge: "30",
//   free_delivery_min: "299",
//   deliveryTime: "20 - 30 mins",
//   franchiseId: "",
//   createdBy: "",
//   gstNumber: "",
//   fssai: "",
//   isVeg: "YES",
//   storeType: "NEAR_BY",
// };

// const inputClass =
//   "w-full min-w-0 rounded-xl border border-theme-border bg-white px-3.5 py-2.5 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt disabled:cursor-not-allowed disabled:bg-gray-100";

// function Field({
//   label,
//   name,
//   value,
//   onChange,
//   error,
//   type = "text",
//   placeholder,
//   required = false,
//   maxLength,
//   min,
//   step,
// }) {
//   return (
//     <div className="min-w-0">
//       <label
//         htmlFor={name}
//         className="mb-1.5 block text-sm font-bold text-theme-ink"
//       >
//         {label}
//         {required && " *"}
//       </label>

//       <input
//         id={name}
//         name={name}
//         type={type}
//         value={value}
//         onChange={onChange}
//         placeholder={placeholder}
//         required={required}
//         maxLength={maxLength}
//         min={min}
//         step={step}
//         className={`${inputClass} ${
//           error ? "border-red-400 focus:border-red-500" : ""
//         }`}
//       />

//       {error && (
//         <p className="mt-1 text-xs text-red-600">{error}</p>
//       )}
//     </div>
//   );
// }

// function getListFromResponse(response) {
//   if (Array.isArray(response)) return response;
//   if (Array.isArray(response?.result)) return response.result;
//   if (Array.isArray(response?.data)) return response.data;
//   if (Array.isArray(response?.result?.data)) return response.result.data;
//   if (Array.isArray(response?.list)) return response.list;
//   return [];
// }

// const getCategoryId = (item) =>
//   item?.id ?? item?.sectionId ?? item?.categoryId ?? item?.ID;

// const getCategoryName = (item) =>
//   item?.name ??
//   item?.sectionName ??
//   item?.categoryName ??
//   item?.title ??
//   "";

// const getFranchiseId = (item) =>
//   item?.id ?? item?.franchiseId ?? item?.franchise_id;

// function validate(form, categories, owners) {
//   const errors = {};

//   const phoneOne = form.phoneOne.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2)
//     errors.storeName = "Enter a valid store name.";

//   if (form.ownerName.trim().length < 2)
//     errors.ownerName = "Enter the owner's name.";

//   if (!/^[6-9]\d{9}$/.test(phoneOne))
//     errors.phoneOne = "Enter a valid 10-digit Indian mobile number.";

//   if (
//     !form.sectionId ||
//     !categories.some(
//       (item) => String(getCategoryId(item)) === String(form.sectionId)
//     )
//   )
//     errors.sectionId = "Select one store category.";

//   if (form.address.trim().length < 5)
//     errors.address = "Enter the complete store address.";

//   if (form.city.trim().length < 2)
//     errors.city = "Enter the store city.";


//   if (
//     !form.franchiseId ||
//     !owners.some(
//       (owner) => String(getFranchiseId(owner)) === String(form.franchiseId)
//     )
//   )
//     errors.franchiseId = "Select a valid franchise.";

//   if (
//     form.gstNumber &&
//     !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(
//       form.gstNumber.trim().toUpperCase()
//     )
//   )
//     errors.gstNumber = "Enter a valid 15-character GSTIN.";

//   if (form.fssai && !/^\d{14}$/.test(form.fssai.trim()))
//     errors.fssai = "Enter a valid 14-digit FSSAI number.";

//   return errors;
// }

// function extractAddressParts(components = []) {
//   const getByType = (types) => {
//     for (const type of types) {
//       const match = components.find((item) =>
//         item?.types?.includes(type)
//       );

//       if (match) {
//         return (
//           match.long_name ||
//           match.longText ||
//           match.short_name ||
//           match.shortText ||
//           ""
//         );
//       }
//     }

//     return "";
//   };

//   const city =
//     getByType([
//       "locality",
//       "postal_town",
//       "administrative_area_level_3",
//       "administrative_area_level_2",
//       "sublocality_level_1",
//       "sublocality",
//     ]) ||
//     getByType(["administrative_area_level_1"]);

//   const landmark =
//     getByType([
//       "point_of_interest",
//       "establishment",
//       "premise",
//       "subpremise",
//       "neighborhood",
//       "sublocality_level_3",
//       "sublocality_level_2",
//       "sublocality_level_1",
//       "route",
//     ]);

//   return {
//     city,
//     landmark: landmark.toLowerCase() === city.toLowerCase()
//       ? ""
//       : landmark,
//   };
// }

// function extractNominatimAddressParts(addressObj = {}) {
//   const city =
//     addressObj.city ||
//     addressObj.town ||
//     addressObj.village ||
//     addressObj.municipality ||
//     addressObj.city_district ||
//     addressObj.state_district ||
//     addressObj.county ||
//     addressObj.suburb ||
//     addressObj.state ||
//     "";

//   const landmark =
//     addressObj.amenity ||
//     addressObj.building ||
//     addressObj.neighbourhood ||
//     addressObj.neighborhood ||
//     addressObj.quarter ||
//     addressObj.suburb ||
//     addressObj.hamlet ||
//     addressObj.road ||
//     "";

//   return {
//     city,
//     landmark:
//       landmark.toLowerCase() === city.toLowerCase()
//         ? ""
//         : landmark,
//   };
// }

// async function reverseGeocodeNominatim(latitude, longitude) {
//   const response = await fetch(
//     `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
//       latitude
//     )}&lon=${encodeURIComponent(longitude)}&addressdetails=1`,
//     {
//       headers: { Accept: "application/json" },
//     }
//   );

//   if (!response.ok) throw new Error("Address lookup failed.");

//   return response.json();
// }

// async function searchLocationsNominatim(query, signal, limit = 6) {
//   const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=${limit}&addressdetails=1&countrycodes=in&q=${encodeURIComponent(
//     query
//   )}`;

//   const response = await fetch(url, {
//     signal,
//     headers: { Accept: "application/json" },
//   });

//   if (!response.ok) {
//     throw new Error("Unable to find the location.");
//   }

//   const results = await response.json();
//   return Array.isArray(results) ? results : [];
// }

// function MapCameraSync({
//   cameraSeq,
//   cameraLat,
//   cameraLng,
//   cameraZoom,
//   viewportRef,
//   currentZoomRef,
// }) {
//   const map = useGoogleMap();

//   useEffect(() => {
//     if (!map || cameraSeq === 0) return;

//     if (viewportRef.current) {
//       map.fitBounds(viewportRef.current);
//       viewportRef.current = null;
//       return;
//     }

//     map.panTo({ lat: cameraLat, lng: cameraLng });
//     const targetZoom = Math.max(currentZoomRef.current || 0, cameraZoom);
//     map.setZoom(targetZoom);
//   }, [map, cameraSeq, cameraLat, cameraLng, cameraZoom, viewportRef, currentZoomRef]);

//   return null;
// }

// function LeafletRecenterMap({ cameraSeq, cameraLat, cameraLng, cameraZoom }) {
//   const map = useLeafletMap();

//   useEffect(() => {
//     if (!map || cameraSeq === 0) return;
//     if (!Number.isFinite(cameraLat) || !Number.isFinite(cameraLng)) return;
//     const targetZoom = Math.max(map.getZoom() || 0, cameraZoom || 15);
//     map.flyTo([cameraLat, cameraLng], targetZoom, { duration: 0.8 });
//   }, [map, cameraSeq, cameraLat, cameraLng, cameraZoom]);

//   return null;
// }

// function LeafletClickHandler({ onPick }) {
//   useMapEvents({
//     click(event) {
//       void onPick(event.latlng.lat, event.latlng.lng);
//     },
//   });

//   return null;
// }

// function useCityAutocompleteSuggestions(inputString, enabled, useGoogleMode) {
//   const placesLib = useMapsLibrary("places");

//   const sessionTokenRef = useRef(null);
//   const lastFetchedKeyRef = useRef(null);
//   const requestIdRef = useRef(0);

//   const [suggestions, setSuggestions] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [retryCount, setRetryCount] = useState(0);

//   const trimmed = inputString.trim();

//   useEffect(() => {
//     if (!enabled) {
//       setIsLoading(false);
//       return undefined;
//     }

//     if (useGoogleMode && !placesLib) {
//       setIsLoading(false);
//       return undefined;
//     }

//     if (trimmed.length < 2) {
//       lastFetchedKeyRef.current = null;
//       setSuggestions((prev) => (prev.length > 0 ? [] : prev));
//       setError(null);
//       setIsLoading(false);
//       return undefined;
//     }

//     const modeKey = useGoogleMode ? "google" : "osm";
//     const requestKey = `${modeKey}::${trimmed}::${retryCount}`;
//     if (lastFetchedKeyRef.current === requestKey) return undefined;

//     let cancelled = false;
//     let completed = false;
//     const controller = new AbortController();
//     const activeRequestId = ++requestIdRef.current;

//     const timerId = window.setTimeout(() => {
//       if (cancelled) return;
//       lastFetchedKeyRef.current = requestKey;
//       setIsLoading(true);
//       setError(null);

//       if (useGoogleMode && placesLib) {
//         const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
//         if (!sessionTokenRef.current) {
//           sessionTokenRef.current = new AutocompleteSessionToken();
//         }

//         AutocompleteSuggestion.fetchAutocompleteSuggestions({
//           input: trimmed,
//           sessionToken: sessionTokenRef.current,
//           region: "in",
//           language: "en",
//         })
//           .then((res) => {
//             if (cancelled || activeRequestId !== requestIdRef.current) return;
//             completed = true;
//             const list = Array.isArray(res?.suggestions) ? res.suggestions : [];
//             setSuggestions(
//               list
//                 .filter((item) => item?.placePrediction)
//                 .map((item) => {
//                   const prediction = item.placePrediction;
//                   const mainText =
//                     prediction.mainText?.text || prediction.text?.text || "";
//                   const secondaryText = prediction.secondaryText?.text || "";
//                   const key =
//                     prediction.placeId || prediction.text?.text || mainText;
//                   return {
//                     source: "google",
//                     key,
//                     mainText,
//                     secondaryText,
//                     raw: item,
//                   };
//                 })
//             );
//             setIsLoading(false);
//           })
//           .catch((err) => {
//             if (cancelled || activeRequestId !== requestIdRef.current) return;
//             completed = true;
//             setSuggestions([]);
//             setIsLoading(false);
//             setError(err instanceof Error ? err : new Error(String(err)));
//             console.error("City autocomplete request failed:", err);
//           });
//         return;
//       }

//       searchLocationsNominatim(trimmed, controller.signal, 6)
//         .then((results) => {
//           if (cancelled || activeRequestId !== requestIdRef.current) return;
//           completed = true;
//           setSuggestions(
//             results.map((item) => {
//               const displayName = item.display_name || "";
//               const parts = displayName.split(",").map((p) => p.trim());
//               const mainText = item.name || parts[0] || displayName;
//               const secondaryText = parts.slice(1).join(", ");
//               return {
//                 source: "nominatim",
//                 key: String(item.place_id || `${item.lat},${item.lon}`),
//                 mainText,
//                 secondaryText,
//                 raw: item,
//               };
//             })
//           );
//           setIsLoading(false);
//         })
//         .catch((err) => {
//           if (
//             cancelled ||
//             err?.name === "AbortError" ||
//             activeRequestId !== requestIdRef.current
//           ) {
//             return;
//           }
//           completed = true;
//           setSuggestions([]);
//           setIsLoading(false);
//           setError(err instanceof Error ? err : new Error(String(err)));
//           console.error("Location search request failed:", err);
//         });
//     }, 300);

//     return () => {
//       cancelled = true;
//       window.clearTimeout(timerId);
//       controller.abort();
//       if (!completed) {
//         if (lastFetchedKeyRef.current === requestKey) {
//           lastFetchedKeyRef.current = null;
//         }
//         setIsLoading(false);
//       }
//     };
//   }, [enabled, useGoogleMode, placesLib, trimmed, retryCount]);

//   const retry = useCallback(() => {
//     lastFetchedKeyRef.current = null;
//     setError(null);
//     setRetryCount((c) => c + 1);
//   }, []);

//   const resetSession = useCallback(() => {
//     sessionTokenRef.current = null;
//     lastFetchedKeyRef.current = null;
//     setError(null);
//     setSuggestions([]);
//     setIsLoading(false);
//   }, []);

//   const clearSuggestions = useCallback(() => {
//     setSuggestions([]);
//   }, []);

//   return {
//     suggestions,
//     isLoading,
//     error,
//     retry,
//     resetSession,
//     clearSuggestions,
//   };
// }

// export default function StoreRegistrationForm() {
//   if (!GOOGLE_MAPS_API_KEY) {
//     return <StoreRegistrationFormInner mapsConfigured={false} />;
//   }

//   return (
//     <APIProvider
//       apiKey={GOOGLE_MAPS_API_KEY}
//       language="en"
//       region="IN"
//       libraries={["places", "geocoding", "marker"]}
//     >
//       <StoreRegistrationFormInner mapsConfigured={true} />
//     </APIProvider>
//   );
// }

// function StoreRegistrationFormInner({ mapsConfigured }) {
//   const navigate = useNavigate();
//   const placesLib = useMapsLibrary("places");
//   const geocodingLib = useMapsLibrary("geocoding");
//   const apiStatus = useApiLoadingStatus();
//   const googleMapsFailed =
//     apiStatus === APILoadingStatus.FAILED ||
//     apiStatus === APILoadingStatus.AUTH_FAILURE;
//   const useGoogleMaps = mapsConfigured && !googleMapsFailed;

//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});

//   const [categories, setCategories] = useState([]);
//   const [owners, setOwners] = useState([]);

//   const [loadingLookups, setLoadingLookups] = useState(true);
//   const [loadingOwners, setLoadingOwners] = useState(false);
//   const [lookupError, setLookupError] = useState("");

//   const [coordinates, setCoordinates] = useState({
//     latitude: "",
//     longitude: "",
//   });

//   const [locationLoading, setLocationLoading] = useState(false);
//   const [geocoding, setGeocoding] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const [message, setMessage] = useState("");
//   const [successStoreId, setSuccessStoreId] = useState("");

//   // Store image upload states
//   const [storeImage, setStoreImage] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");
//   const [imageUploading, setImageUploading] = useState(false);
//   const [imageUploadStatus, setImageUploadStatus] = useState("idle");
//   const [imageUploadError, setImageUploadError] = useState("");

//   const [cameraState, setCameraState] = useState({
//     seq: 0,
//     lat: DEFAULT_CENTER.lat,
//     lng: DEFAULT_CENTER.lng,
//     zoom: DEFAULT_ZOOM,
//   });
//   const pendingViewportRef = useRef(null);
//   const currentZoomRef = useRef(DEFAULT_ZOOM);

//   const [cityQuery, setCityQuery] = useState("");
//   const [citySearchQuery, setCitySearchQuery] = useState("");
//   const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
//   const [cityLookupVersion, setCityLookupVersion] = useState(0);

//   const skipCityGeocodeTargetRef = useRef(null);
//   const lastGeocodedCityKeyRef = useRef(null);
//   const ownersRequestIdRef = useRef(0);

//   const {
//     suggestions: citySuggestions,
//     isLoading: loadingCitySuggestions,
//     error: citySuggestionsError,
//     retry: retryCitySuggestions,
//     resetSession: resetCitySession,
//     clearSuggestions: clearCitySuggestions,
//   } = useCityAutocompleteSuggestions(
//     citySearchQuery,
//     cityDropdownOpen,
//     useGoogleMaps
//   );

//   const moveMapCamera = useCallback((lat, lng, zoom = 15, viewport = null) => {
//     pendingViewportRef.current = viewport;
//     setCameraState((prev) => ({
//       seq: prev.seq + 1,
//       lat: Number(lat),
//       lng: Number(lng),
//       zoom,
//     }));
//   }, []);

//   // Generate and clean up the local image preview.
//   useEffect(() => {
//     if (!storeImage) {
//       setImagePreview("");
//       return undefined;
//     }

//     const previewUrl = URL.createObjectURL(storeImage);
//     setImagePreview(previewUrl);

//     return () => {
//       URL.revokeObjectURL(previewUrl);
//     };
//   }, [storeImage]);

//   // Load store categories
//   useEffect(() => {
//     let active = true;

//     (async () => {
//       setLoadingLookups(true);

//       try {
//         if (!API_BASE_URL) {
//           throw new Error(
//             "VITE_API_BASE_URL is not configured in your .env file."
//           );
//         }

//         if (!API_ACCESS_KEY) {
//           throw new Error("VITE_API_ACCESS_KEY is missing.");
//         }

//         const response = await fetch(`${API_BASE_URL}/Category/list`, {
//           method: "GET",
//           headers: {
//             Accept: "application/json",
//             "api-access-key": API_ACCESS_KEY,
//           },
//         });

//         const raw = await response.text();
//         let result;

//         try {
//           result = raw ? JSON.parse(raw) : {};
//         } catch {
//           throw new Error("Category API returned a non-JSON response.");
//         }

//         if (!response.ok || result?.status === false) {
//           throw new Error(
//             result?.message ||
//               `Category lookup failed (${response.status}).`
//           );
//         }

//         const list = getListFromResponse(result);

//         if (!list.length) {
//           throw new Error("The Category API returned no categories.");
//         }

//         if (active) setCategories(list);
//       } catch (error) {
//         if (active) {
//           setLookupError(error.message || "Unable to load categories.");
//         }
//       } finally {
//         if (active) setLoadingLookups(false);
//       }
//     })();

//     return () => {
//       active = false;
//     };
//   }, []);

//   const fetchOwnersForCoordinates = useCallback(
//     async (latitude, longitude, cityLabel) => {
//       const requestId = ++ownersRequestIdRef.current;
//       setLoadingOwners(true);
//       setLookupError("");

//       try {
//         const result = await getFranchiseOwners(latitude, longitude);
//         if (requestId !== ownersRequestIdRef.current) return;

//         const list = getListFromResponse(result);
//         setOwners(list);

//         if (!list.length) {
//           setLookupError(
//             cityLabel
//               ? `No nearby franchise owners found for ${cityLabel}.`
//               : "No nearby franchise owners found for this location."
//           );
//         }
//       } catch (error) {
//         if (requestId !== ownersRequestIdRef.current) return;
//         console.error("City franchise lookup error:", error);
//         setOwners([]);
//         setLookupError(
//           error.message ||
//             "Unable to load franchise owners for this location."
//         );
//       } finally {
//         if (requestId === ownersRequestIdRef.current) {
//           setLoadingOwners(false);
//         }
//       }
//     },
//     []
//   );

//   // CITY-BASED FRANCHISE OWNER LOOKUP (fallback if user types city without clicking a suggestion)
//   useEffect(() => {
//     const city = cityQuery.trim();

//     if (
//       skipCityGeocodeTargetRef.current &&
//       city === skipCityGeocodeTargetRef.current.trim()
//     ) {
//       skipCityGeocodeTargetRef.current = null;
//       return undefined;
//     }

//     if (city.length < 2) {
//       lastGeocodedCityKeyRef.current = null;
//       setOwners([]);
//       setLoadingOwners(false);
//       setGeocoding(false);
//       return undefined;
//     }

//     if (useGoogleMaps && !geocodingLib) {
//       return undefined;
//     }

//     const geocodeKey = `${useGoogleMaps ? "google" : "osm"}::${city}::${cityLookupVersion}`;
//     if (lastGeocodedCityKeyRef.current === geocodeKey) {
//       return undefined;
//     }

//     let active = true;
//     const controller = new AbortController();

//     const timer = window.setTimeout(async () => {
//       lastGeocodedCityKeyRef.current = geocodeKey;
//       setGeocoding(true);
//       setLookupError("");

//       try {
//         let latitude = "";
//         let longitude = "";
//         let viewport = null;

//         if (useGoogleMaps && geocodingLib) {
//           const geocoder = new geocodingLib.Geocoder();
//           const { results } = await geocoder.geocode({
//             address: `${city}, India`,
//             region: "IN",
//           });

//           if (!active) return;

//           const firstResult = results?.[0];
//           const loc = firstResult?.geometry?.location;

//           if (!loc) {
//             throw new Error(
//               `No location found for ${city}. Please select a location from the list.`
//             );
//           }

//           latitude = String(loc.lat());
//           longitude = String(loc.lng());
//           viewport = firstResult.geometry?.viewport ?? null;
//         } else {
//           const results = await searchLocationsNominatim(
//             `${city}, India`,
//             controller.signal,
//             1
//           );

//           if (!active) return;

//           const place = results?.[0];
//           if (!place?.lat || !place?.lon) {
//             throw new Error(
//               `No location found for ${city}. Please enter a valid city name.`
//             );
//           }

//           latitude = String(place.lat);
//           longitude = String(place.lon);
//         }

//         setCoordinates({
//           latitude,
//           longitude,
//         });

//         moveMapCamera(
//           Number(latitude),
//           Number(longitude),
//           useGoogleMaps ? 13 : 15,
//           viewport
//         );

//         await fetchOwnersForCoordinates(latitude, longitude, city);
//       } catch (error) {
//         if (!active || error?.name === "AbortError") return;
//         console.error("City geocode lookup error:", error);
//         setOwners([]);
//         setLookupError(
//           error.message ||
//             "Unable to find coordinates for this city."
//         );
//       } finally {
//         if (active) {
//           setGeocoding(false);
//         }
//       }
//     }, 900);

//     return () => {
//       active = false;
//       window.clearTimeout(timer);
//       controller.abort();
//     };
//   }, [
//     cityQuery,
//     cityLookupVersion,
//     useGoogleMaps,
//     geocodingLib,
//     moveMapCamera,
//     fetchOwnersForCoordinates,
//   ]);

//   const handleSelectCitySuggestion = useCallback(
//     async (item) => {
//       if (!item) return;

//       setCityDropdownOpen(false);
//       setGeocoding(true);
//       setLookupError("");
//       setMessage("");

//       try {
//         if (item.source === "google") {
//           const suggestion = item.raw;
//           if (!placesLib || !suggestion?.placePrediction) return;

//           const prediction = suggestion.placePrediction;
//           const place = prediction.toPlace();

//           await place.fetchFields({
//             fields: [
//               "displayName",
//               "formattedAddress",
//               "location",
//               "viewport",
//               "addressComponents",
//             ],
//           });

//           resetCitySession();

//           if (!place.location) {
//             throw new Error("Selected location does not have coordinates.");
//           }

//           const latitude = String(place.location.lat());
//           const longitude = String(place.location.lng());

//           const { city: parsedCity, landmark: parsedLandmark } =
//             extractAddressParts(place.addressComponents || []);

//           const resolvedCity =
//             parsedCity ||
//             place.displayName ||
//             prediction.mainText?.text ||
//             prediction.text?.text ||
//             "";

//           skipCityGeocodeTargetRef.current = resolvedCity;
//           setCityQuery(resolvedCity);
//           setCitySearchQuery(resolvedCity);
//           clearCitySuggestions();

//           setForm((previous) => ({
//             ...previous,
//             city: resolvedCity || previous.city,
//             landmark: parsedLandmark,
//             address: place.formattedAddress || previous.address,
//             franchiseId: "",
//           }));

//           setErrors((previous) => ({
//             ...previous,
//             address: place.formattedAddress ? "" : previous.address,
//             city: "",
//             landmark: "",
//             franchiseId: "",
//           }));

//           setCoordinates({
//             latitude,
//             longitude,
//           });

//           moveMapCamera(
//             Number(latitude),
//             Number(longitude),
//             place.viewport ? 13 : 14,
//             place.viewport ?? null
//           );

//           await fetchOwnersForCoordinates(latitude, longitude, resolvedCity);
//           return;
//         }

//         const place = item.raw;
//         if (!place?.lat || !place?.lon) {
//           throw new Error("Selected location does not have coordinates.");
//         }

//         const latitude = String(place.lat);
//         const longitude = String(place.lon);
//         const { city: parsedCity, landmark: parsedLandmark } =
//           extractNominatimAddressParts(place.address || {});
//         const resolvedCity = parsedCity || item.mainText || "";
//         const resolvedAddress = place.display_name || "";

//         resetCitySession();
//         skipCityGeocodeTargetRef.current = resolvedCity;
//         setCityQuery(resolvedCity);
//         setCitySearchQuery(resolvedCity);
//         clearCitySuggestions();

//         setForm((previous) => ({
//           ...previous,
//           city: resolvedCity || previous.city,
//           landmark: parsedLandmark,
//           address: resolvedAddress || previous.address,
//           franchiseId: "",
//         }));

//         setErrors((previous) => ({
//           ...previous,
//           address: resolvedAddress ? "" : previous.address,
//           city: resolvedCity ? "" : previous.city,
//           landmark: "",
//           franchiseId: "",
//         }));

//         setCoordinates({
//           latitude,
//           longitude,
//         });

//         moveMapCamera(Number(latitude), Number(longitude), 15);
//         await fetchOwnersForCoordinates(latitude, longitude, resolvedCity);
//       } catch (error) {
//         console.error("Place selection failed:", error);
//         setLookupError(
//           error.message || "Unable to load details for the selected location."
//         );
//       } finally {
//         setGeocoding(false);
//       }
//     },
//     [
//       placesLib,
//       resetCitySession,
//       clearCitySuggestions,
//       moveMapCamera,
//       fetchOwnersForCoordinates,
//     ]
//   );

//   const updateField = (event) => {
//     const { name, value } = event.target;

//     const nextValue =
//       name === "email"
//         ? value.toLowerCase()
//         : name === "gstNumber"
//           ? value.toUpperCase()
//           : value;

//     setForm((previous) => ({
//       ...previous,
//       [name]: nextValue,
//       ...(name === "city" ? { franchiseId: "" } : {}),
//     }));

//     setErrors((previous) => ({
//       ...previous,
//       [name]: "",
//       ...(name === "city" ? { franchiseId: "" } : {}),
//     }));

//     if (name === "city") {
//       skipCityGeocodeTargetRef.current = null;
//       setCityQuery(value);
//       setCitySearchQuery(value);
//       setCityDropdownOpen(true);
//       setOwners([]);

//       setCoordinates({
//         latitude: "",
//         longitude: "",
//       });

//       setLookupError("");
//       setCityLookupVersion((previous) => previous + 1);
//     }

//     setMessage("");
//   };

//   const selectCategory = (categoryId) => {
//     setForm((previous) => ({
//       ...previous,
//       sectionId: String(categoryId),
//     }));

//     setErrors((previous) => ({
//       ...previous,
//       sectionId: "",
//     }));

//     setMessage("");
//   };

//   // Map location selection (click on map, drag pin, or Use My Location)
//   const applyMapLocation = useCallback(
//   async (latitude, longitude, options = {}) => {
//     const latNum = Number(latitude);
//     const lngNum = Number(longitude);

//     if (
//       !Number.isFinite(latNum) ||
//       !Number.isFinite(lngNum) ||
//       latNum < -90 ||
//       latNum > 90 ||
//       lngNum < -180 ||
//       lngNum > 180
//     ) {
//       return;
//     }

//     const {
//       minZoom = 15,
//       successMessage =
//         "Location detected successfully. Please verify your address.",
//       fallbackMessage =
//         "Coordinates detected. Please enter the address manually.",
//     } = options;

//     const lat = String(latNum);
//     const lng = String(lngNum);

//     setLocationLoading(true);
//     setGeocoding(true);
//     setMessage("");
//     setLookupError("");

//     setCityDropdownOpen(false);
//     clearCitySuggestions();

//     // Update selected coordinates.
//     setCoordinates({
//       latitude: lat,
//       longitude: lng,
//     });

//     // Move map to selected location.
//     moveMapCamera(
//       latNum,
//       lngNum,
//       Math.max(currentZoomRef.current || 0, minZoom)
//     );

//     let resolvedAddress = "";
//     let resolvedCity = "";
//     let resolvedLandmark = "";

//     let googleSuccess = false;

//     try {
//       // =====================================
//       // STEP 1: TRY GOOGLE MAPS GEOCODING
//       // =====================================

//       if (useGoogleMaps) {
//         try {
//           let activeGeocodingLib = geocodingLib;

//           // Load Geocoding library if it is not ready.
//           if (
//             !activeGeocodingLib &&
//             window.google?.maps?.importLibrary
//           ) {
//             activeGeocodingLib =
//               await window.google.maps.importLibrary("geocoding");
//           }

//           if (activeGeocodingLib?.Geocoder) {
//             const geocoder = new activeGeocodingLib.Geocoder();

//             const response = await geocoder.geocode({
//               location: {
//                 lat: latNum,
//                 lng: lngNum,
//               },
//             });

//             const results = response?.results || [];

//             // Prefer a complete address instead of plus code.
//             const primaryResult =
//               results.find(
//                 (item) =>
//                   item.formatted_address &&
//                   !item.types?.includes("plus_code")
//               ) || results[0];

//             if (primaryResult) {
//               const allComponents = results.flatMap(
//                 (item) => item.address_components || []
//               );

//               const components =
//                 primaryResult.address_components?.length
//                   ? [
//                       ...primaryResult.address_components,
//                       ...allComponents,
//                     ]
//                   : allComponents;

//               const parts = extractAddressParts(components);

//               resolvedCity = parts.city;
//               resolvedLandmark = parts.landmark;

//               resolvedAddress =
//                 primaryResult.formatted_address || "";

//               googleSuccess = Boolean(resolvedAddress);
//             }
//           }
//         } catch (googleError) {
//           console.warn(
//             "Google reverse geocoding failed. Trying OpenStreetMap...",
//             googleError
//           );
//         }
//       }

//       // =====================================
//       // STEP 2: FALLBACK TO OPENSTREETMAP
//       // =====================================

//       if (!googleSuccess || !resolvedAddress) {
//         try {
//           const osmResult = await reverseGeocodeNominatim(
//             latNum,
//             lngNum
//           );

//           if (osmResult) {
//             const parts = extractNominatimAddressParts(
//               osmResult.address || {}
//             );

//             // Use OSM values if Google did not return them.
//             resolvedCity = resolvedCity || parts.city;
//             resolvedLandmark =
//               resolvedLandmark || parts.landmark;

//             resolvedAddress =
//               resolvedAddress || osmResult.display_name || "";
//           }
//         } catch (osmError) {
//           console.error(
//             "OpenStreetMap reverse geocoding failed:",
//             osmError
//           );
//         }
//       }

//       // =====================================
//       // STEP 3: UPDATE ALL ADDRESS FIELDS
//       // =====================================

//       if (resolvedAddress || resolvedCity || resolvedLandmark) {
//         // Update the form fields together.
//         setForm((previous) => ({
//           ...previous,

//           address:
//             resolvedAddress || previous.address,

//           city:
//             resolvedCity || previous.city,

//           landmark:
//             resolvedLandmark || previous.landmark,

//           // Reset franchise selection when location changes.
//           franchiseId: "",
//         }));

//         // Keep city autocomplete and franchise lookup synchronized.
//         if (resolvedCity) {
//           skipCityGeocodeTargetRef.current = resolvedCity;

//           setCityQuery(resolvedCity);
//           setCitySearchQuery(resolvedCity);
//         }

//         setErrors((previous) => ({
//           ...previous,
//           address: resolvedAddress
//             ? ""
//             : previous.address,
//           city: resolvedCity
//             ? ""
//             : previous.city,
//           landmark: "",
//           franchiseId: "",
//         }));

//         setMessage(successMessage);
//       } else {
//         setMessage(fallbackMessage);
//       }

//       // =====================================
//       // STEP 4: FETCH NEARBY FRANCHISE OWNERS
//       // =====================================

//       await fetchOwnersForCoordinates(
//         lat,
//         lng,
//         resolvedCity
//       );
//     } catch (error) {
//       console.error("Map location processing error:", error);

//       setMessage(
//         "Location selected, but address lookup failed. Please enter the address manually."
//       );
//     } finally {
//       setLocationLoading(false);
//       setGeocoding(false);
//     }
//   },
//   [
//     useGoogleMaps,
//     geocodingLib,
//     clearCitySuggestions,
//     moveMapCamera,
//     fetchOwnersForCoordinates,
//   ]
// );

//   const handleMapClick = useCallback(
//   (event) => {
//     const latLng = event.detail?.latLng;

//     if (!latLng) return;

//     const lat =
//       typeof latLng.lat === "function"
//         ? latLng.lat()
//         : latLng.lat;

//     const lng =
//       typeof latLng.lng === "function"
//         ? latLng.lng()
//         : latLng.lng;

//     if (
//       typeof lat !== "number" ||
//       typeof lng !== "number"
//     ) {
//       return;
//     }

//     void applyMapLocation(lat, lng);
//   },
//   [applyMapLocation]
// );

//  const useMyLocation = () => {
//   if (!navigator.geolocation) {
//     setMessage(
//       "Location is not supported by your browser."
//     );
//     return;
//   }

//   if (!window.isSecureContext) {
//     setMessage(
//       "Please use HTTPS to access your current location."
//     );
//     return;
//   }

//   setLocationLoading(true);
//   setMessage("");

//   navigator.geolocation.getCurrentPosition(
//     async (position) => {
//       const { latitude, longitude } = position.coords;

//       await applyMapLocation(latitude, longitude, {
//         minZoom: 16,
//         successMessage:
//           "Your current location and address were detected successfully.",
//         fallbackMessage:
//           "Your coordinates were detected, but the address could not be resolved.",
//       });
//     },

//     (error) => {
//       setLocationLoading(false);

//       if (error.code === 1) {
//         setMessage(
//           "Location permission denied. Please allow location access in browser settings."
//         );
//       } else if (error.code === 2) {
//         setMessage(
//           "Your current location is unavailable. Please try again."
//         );
//       } else if (error.code === 3) {
//         setMessage(
//           "Location request timed out. Please try again."
//         );
//       } else {
//         setMessage(
//           "Unable to detect your location."
//         );
//       }
//     },

//     {
//       enableHighAccuracy: true,
//       timeout: 15000,
//       maximumAge: 0,
//     }
//   );
// };

//   // Select store image
//   const handleImageChange = (event) => {
//     const file = event.target.files?.[0];

//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       setMessage("Please choose an image file.");
//       event.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       setMessage("Store image must be 5 MB or smaller.");
//       event.target.value = "";
//       return;
//     }

//     setStoreImage(file);
//     setImageUploadError("");
//     setImageUploadStatus("idle");
//     setMessage("");
//   };

//   // Upload image using the existing storeApi function.
//   const handleStoreImageUpload = async (storeId) => {
//     if (!storeId) {
//       setImageUploadError("Store ID is missing.");
//       setImageUploadStatus("error");
//       return false;
//     }

//     if (!storeImage) {
//       setImageUploadError("Please select a store image.");
//       setImageUploadStatus("error");
//       return false;
//     }

//     if (imageUploading) return false;

//     setImageUploading(true);
//     setImageUploadError("");
//     setImageUploadStatus("uploading");

//     try {
//       const result = await uploadStoreImage(storeId, storeImage);

//       console.log("Store image upload response:", result);

//       setImageUploadStatus("success");
//       setImageUploadError("");

//       // Clear selected image only after successful upload.
//       setStoreImage(null);

//       return true;
//     } catch (error) {
//       console.error("Store image upload error:", error);

//       setImageUploadStatus("error");
//       setImageUploadError(
//         error.message || "Unable to upload store image."
//       );

//       // Keep the selected image so the user can retry.
//       return false;
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   const hasValidCoordinates = Boolean(
//     coordinates.latitude &&
//       coordinates.longitude &&
//       Number.isFinite(Number(coordinates.latitude)) &&
//       Number.isFinite(Number(coordinates.longitude))
//   );

//   const leafletPosition = useMemo(() => {
//     if (hasValidCoordinates) {
//       return [Number(coordinates.latitude), Number(coordinates.longitude)];
//     }

//     return [DEFAULT_CENTER.lat, DEFAULT_CENTER.lng];
//   }, [hasValidCoordinates, coordinates.latitude, coordinates.longitude]);

//   // Submit store registration
//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (
//       submitting ||
//       imageUploading ||
//       locationLoading ||
//       geocoding ||
//       loadingOwners
//     ) {
//       return;
//     }

//     const validationErrors = validate(form, categories, owners);

//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length) {
//       setMessage(
//         "Please correct the highlighted fields before submitting."
//       );

//       document.getElementById(
//         Object.keys(validationErrors)[0]
//       )?.focus();

//       return;
//     }

//     if (!form.sectionId) {
//       setMessage(
//         "A category (sectionId) is required. Store creation has been stopped."
//       );
//       return;
//     }

//     const payload = {
//       id: "",
//       name: form.storeName.trim(),
//       sectionId: Number(form.sectionId),
//       cName: form.ownerName.trim(),
//       phoneOne: form.phoneOne.replace(/\D/g, ""),
//       phoneTwo: "",
//       address: form.address.trim(),
//       city: form.city.trim(),
//       landmark: form.landmark.trim(),
//       latitude:
//         coordinates.latitude === ""
//           ? null
//           : Number(coordinates.latitude),
//       longitude:
//         coordinates.longitude === ""
//           ? null
//           : Number(coordinates.longitude),
//       // Keep the existing backend delivery fields with their default values.
//       // Delivery settings are no longer shown in the registration UI.
//       radius: Number(form.radius),
//       dCharge: Number(form.dCharge),
//       free_delivery_min: Number(form.free_delivery_min),
//       deliveryTime: form.deliveryTime.trim(),
//       gstNumber: form.gstNumber.trim().toUpperCase(),
//       fssai: form.fssai.trim(),
//       mail: form.email.trim().toLowerCase(),
//       franchiseId: Number(form.franchiseId),
//       createdBy: Number(form.createdBy) || 0,
//       isVeg: form.isVeg,
//       storeType: form.storeType,
//     };

//     setSubmitting(true);
//     setMessage("");

//     try {
//       // Step 1: Create the store.
//       const response = await fetch(`${API_BASE_URL}/Store/update`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//           "api-access-key": API_ACCESS_KEY,
//         },
//         body: JSON.stringify(payload),
//       });

//       const raw = await response.text();
//       let result;

//       try {
//         result = raw ? JSON.parse(raw) : {};
//       } catch {
//         throw new Error(
//           "The server returned a non-JSON response. Check the API URL and backend response."
//         );
//       }

//       if (!response.ok || result?.status === false) {
//         throw new Error(
//           result?.message ||
//             result?.msg ||
//             `Store API request failed (${response.status}).`
//         );
//       }

//       // Step 2: Get the newly created store ID.
//       const storeId =
//         result?.result?.id ??
//         result?.data?.id ??
//         result?.id;

//       if (
//         storeId === undefined ||
//         storeId === null ||
//         storeId === ""
//       ) {
//         throw new Error(
//           result?.message ||
//             result?.msg ||
//             "The API did not return result.id. Check the Store API response."
//         );
//       }

//       // Step 3: Show the success screen and reset store fields.
//       setSuccessStoreId(String(storeId));

//       setForm(initialForm);

//       setCoordinates({
//         latitude: "",
//         longitude: "",
//       });

//       pendingViewportRef.current = null;
//       currentZoomRef.current = DEFAULT_ZOOM;
//       setCameraState({
//         seq: 0,
//         lat: DEFAULT_CENTER.lat,
//         lng: DEFAULT_CENTER.lng,
//         zoom: DEFAULT_ZOOM,
//       });
//       setCityQuery("");
//       setCitySearchQuery("");
//       setCityDropdownOpen(false);
//       resetCitySession();
//       setOwners([]);
//       setErrors({});
//       setLookupError("");

//       // IMPORTANT:
//       // Do not clear storeImage here.
//       // It is required by the image upload API below.

//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });

//       // Step 4: Upload the selected image using the new store ID.
//       if (storeImage) {
//         await handleStoreImageUpload(storeId);
//       } else {
//         setImageUploadStatus("skipped");
//       }
//     } catch (error) {
//       console.error("Store registration API error:", error);

//       setMessage(
//         error.message ||
//           "Unable to register the store. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // Retry image upload from the success screen.
//   const handleRetryImageUpload = async () => {
//     if (!successStoreId || !storeImage || imageUploading) return;

//     await handleStoreImageUpload(successStoreId);
//   };

//   return (
//     <>
//       <main className="min-h-screen overflow-y-auto bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-3 font-sans text-theme-ink sm:px-4 sm:py-4">
//         <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col">
//           <button
//             type="button"
//             onClick={() => navigate("/store-registration")}
//             className="mb-2 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
//           >
//             <ArrowLeft size={18} />
//             Back to Store Partner
//           </button>

//           <div className="flex flex-1 flex-col rounded-2xl border border-theme-border/60 bg-white shadow-xl">
//             <header className="shrink-0 bg-theme-primary px-4 py-3 text-white sm:px-6 sm:py-3">
//               <div className="flex items-center gap-3">
//                 <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15">
//                   <Store size={24} />
//                 </span>

//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
//                     Join Our Network
//                   </p>

//                   <h1 className="mt-0.5 text-xl font-extrabold sm:text-2xl">
//                     Store Registration
//                   </h1>
//                 </div>
//               </div>

//               <p className="mt-1 text-xs text-white/85">
//                 Enter your store details to register directly with the
//                 EatProtein store system.
//               </p>
//             </header>

//             {successStoreId ? (
//               <div className="px-5 py-12 text-center sm:px-8">
//                 <CheckCircle2
//                   size={58}
//                   className="mx-auto text-theme-primary"
//                 />

//                 <h2 className="mt-4 text-2xl font-extrabold text-theme-ink">
//                   Store Registered Successfully!
//                 </h2>

//                 <p className="mt-2 text-sm text-theme-ink-muted">
//                   Your store registration ID is{" "}
//                   <strong>{successStoreId}</strong>.
//                 </p>

//                 {/* STORE IMAGE UPLOAD STATUS */}
//                 <div className="mx-auto mt-7 max-w-lg rounded-2xl border border-theme-border bg-theme-surface-alt p-5 text-left">
//                   <h3 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                     <ImagePlus size={19} />
//                     Store Image
//                   </h3>

//                   {imageUploadStatus === "success" && (
//                     <div className="mt-3 flex items-start gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">
//                       <CheckCircle2
//                         size={18}
//                         className="mt-0.5 shrink-0"
//                       />
//                       <div>
//                         <p className="font-bold">
//                           Store image uploaded successfully!
//                         </p>
//                         <p className="mt-1 text-xs">
//                           The image has been sent to the store image API.
//                         </p>
//                       </div>
//                     </div>
//                   )}

//                   {imageUploadStatus === "uploading" && (
//                     <div className="mt-3 flex items-center gap-2 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-700">
//                       <LoaderCircle
//                         size={18}
//                         className="animate-spin"
//                       />
//                       Uploading store image...
//                     </div>
//                   )}

//                   {imageUploadStatus === "error" && (
//                     <div className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">
//                       <p className="font-bold">
//                         Image upload failed.
//                       </p>
//                       <p className="mt-1 text-xs">
//                         {imageUploadError}
//                       </p>
//                     </div>
//                   )}

//                   {imageUploadStatus === "skipped" && (
//                     <p className="mt-3 rounded-xl bg-white p-3 text-sm text-theme-ink-muted">
//                       No image was selected during registration. You can
//                       upload the store image now.
//                     </p>
//                   )}

//                   {/* Image preview and retry selection */}
//                   {imagePreview && (
//                     <div className="mt-4 flex items-center gap-3 rounded-xl bg-white p-3">
//                       <img
//                         src={imagePreview}
//                         alt="Selected store"
//                         className="h-16 w-20 rounded-lg object-cover"
//                       />

//                       <div className="min-w-0">
//                         <p className="break-all text-xs font-bold text-theme-ink">
//                           {storeImage?.name}
//                         </p>
//                         <p className="mt-1 text-[11px] text-theme-ink-muted">
//                           Selected store image
//                         </p>
//                       </div>
//                     </div>
//                   )}

//                   {/* Allow image selection if no image was selected or upload failed */}
//                   {imageUploadStatus !== "success" && (
//                     <div className="mt-4">
//                       <label
//                         htmlFor="successStoreImage"
//                         className="mb-2 block text-sm font-bold text-theme-ink"
//                       >
//                         {storeImage
//                           ? "Choose another image (optional)"
//                           : "Select Store Image"}
//                       </label>

//                       <input
//                         id="successStoreImage"
//                         type="file"
//                         accept="image/*"
//                         onChange={handleImageChange}
//                         disabled={imageUploading}
//                         className="block w-full text-xs text-theme-ink file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-bold file:text-theme-primary-dark"
//                       />

//                       <p className="mt-1 text-[11px] text-theme-ink-muted">
//                         JPG, PNG or WEBP · Maximum 5 MB
//                       </p>
//                     </div>
//                   )}

//                   {imageUploadStatus !== "success" && (
//                     <button
//                       type="button"
//                       onClick={handleRetryImageUpload}
//                       disabled={!storeImage || imageUploading}
//                       className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-theme-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
//                     >
//                       {imageUploading ? (
//                         <>
//                           <LoaderCircle
//                             size={17}
//                             className="animate-spin"
//                           />
//                           Uploading Image...
//                         </>
//                       ) : (
//                         <>
//                           <Upload size={17} />
//                           {imageUploadStatus === "error"
//                             ? "Retry Image Upload"
//                             : "Upload Store Image"}
//                         </>
//                       )}
//                     </button>
//                   )}
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => navigate("/store-registration")}
//                   className="mt-6 rounded-xl bg-theme-accent px-6 py-3 text-sm font-bold text-white"
//                 >
//                   Back to Store Partner
//                 </button>
//               </div>
//             ) : (
//               <form
//                 noValidate
//                 onSubmit={handleSubmit}
//                 className="p-3 sm:p-4 lg:flex lg:flex-col"
//               >
//                 <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.85fr)] lg:gap-4">
//                   {/* LEFT SIDE FORM */}
//                   <div className="min-w-0 space-y-3 lg:pr-1">
//                     {/* STORE AND OWNER INFORMATION */}
//                     <section>
//                       <h2 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
//                         <Store size={19} />
//                         Store & Owner Information
//                       </h2>

//                       <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
//                         <Field
//                           label="Store Name"
//                           name="storeName"
//                           value={form.storeName}
//                           onChange={updateField}
//                           error={errors.storeName}
//                           placeholder="Your store name"
//                           required
//                           maxLength={100}
//                         />

//                         <Field
//                           label="Owner Name"
//                           name="ownerName"
//                           value={form.ownerName}
//                           onChange={updateField}
//                           error={errors.ownerName}
//                           placeholder="Owner's full name"
//                           required
//                           maxLength={80}
//                         />

//                         <Field
//                           label="Email Address"
//                           name="email"
//                           type="email"
//                           value={form.email}
//                           onChange={updateField}
//                           placeholder="you@example.com"
//                           maxLength={254}
//                         />

//                         <Field
//                           label="Phone Number 1 (Owner Login)"
//                           name="phoneOne"
//                           type="tel"
//                           value={form.phoneOne}
//                           onChange={updateField}
//                           error={errors.phoneOne}
//                           placeholder="9876543210"
//                           required
//                           maxLength={10}
//                         />

//                         <Field
//                           label="GST Number (Optional)"
//                           name="gstNumber"
//                           value={form.gstNumber}
//                           onChange={updateField}
//                           error={errors.gstNumber}
//                           placeholder="15-character GSTIN"
//                           maxLength={15}
//                         />

//                         <Field
//                           label="FSSAI Number (Optional)"
//                           name="fssai"
//                           value={form.fssai}
//                           onChange={updateField}
//                           error={errors.fssai}
//                           placeholder="14-digit license number"
//                           maxLength={14}
//                         />

//                       </div>
//                     </section>

//                     {/* CATEGORY AND IMAGE */}
//                     <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//                       {/* STORE CATEGORY */}
//                       <section className="min-w-0">
//                         <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
//                           <div>
//                             <h2 className="text-base font-extrabold text-theme-primary-dark">
//                               Store Category{" "}
//                               <span className="text-red-500">*</span>
//                             </h2>

//                             <p className="mt-0.5 text-xs text-theme-ink-muted">
//                               Choose one category for your store.
//                             </p>
//                           </div>

//                           {loadingLookups && (
//                             <span className="text-xs text-theme-ink-muted">
//                               Loading categories...
//                             </span>
//                           )}
//                         </div>

//                         <div className="flex flex-wrap gap-2">
//                           {categories.map((category) => {
//                             const id = getCategoryId(category);
//                             const selected =
//                               String(form.sectionId) === String(id);

//                             return (
//                               <button
//                                 key={id}
//                                 type="button"
//                                 aria-pressed={selected}
//                                 onClick={() => selectCategory(id)}
//                                 className={`rounded-xl border px-3 py-2 text-xs font-bold transition sm:text-sm ${
//                                   selected
//                                     ? "border-theme-primary bg-theme-primary text-white shadow-sm"
//                                     : "border-theme-border bg-white text-theme-ink hover:border-theme-primary hover:bg-theme-surface-alt"
//                                 }`}
//                               >
//                                 {getCategoryName(category)}

//                                 {selected && (
//                                   <CheckCircle2
//                                     size={14}
//                                     className="ml-1.5 inline"
//                                   />
//                                 )}
//                               </button>
//                             );
//                           })}
//                         </div>

//                         {errors.sectionId && (
//                           <p className="mt-1.5 text-xs text-red-600">
//                             {errors.sectionId}
//                           </p>
//                         )}

//                         {!loadingLookups && categories.length === 0 && (
//                           <p className="mt-1.5 text-xs text-red-600">
//                             Categories could not be loaded. {lookupError}
//                           </p>
//                         )}
//                       </section>

//                       {/* STORE IMAGE */}
//                       <section className="min-w-0">
//                         <h2 className="mb-2 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                           <ImagePlus size={18} />
//                           Store Image
//                         </h2>

//                         <div className="flex min-h-[76px] items-center gap-3 rounded-xl border border-dashed border-theme-border bg-theme-surface-alt/70 p-3">
//                           {imagePreview ? (
//                             <img
//                               src={imagePreview}
//                               alt="Store preview"
//                               className="h-14 w-16 rounded-lg object-cover"
//                             />
//                           ) : (
//                             <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white text-theme-primary">
//                               <ImagePlus size={21} />
//                             </span>
//                           )}

//                           <div className="min-w-0 flex-1">
//                             <label
//                               htmlFor="storeImage"
//                               className="block cursor-pointer text-xs font-bold text-theme-primary-dark"
//                             >
//                               {storeImage
//                                 ? storeImage.name
//                                 : "Upload Store Image (Optional)"}
//                             </label>

//                             <p className="mt-1 text-[11px] text-theme-ink-muted">
//                               JPG, PNG or WEBP · Maximum 5 MB
//                             </p>

//                             <input
//                               id="storeImage"
//                               type="file"
//                               accept="image/*"
//                               onChange={handleImageChange}
//                               className="mt-1 block w-full text-xs text-theme-ink file:mr-2 file:rounded-md file:border-0 file:bg-white file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-theme-primary-dark"
//                             />
//                           </div>

//                           {imagePreview && (
//                             <button
//                               type="button"
//                               onClick={() => {
//                                 setStoreImage(null);
//                                 setImageUploadError("");
//                                 setImageUploadStatus("idle");
//                               }}
//                               aria-label="Remove image"
//                               className="rounded-lg p-2 text-theme-ink-muted hover:bg-white"
//                             >
//                               <X size={16} />
//                             </button>
//                           )}
//                         </div>

//                         <p className="mt-1 text-[10px] text-theme-ink-muted">
//                           The image will be uploaded after the store is
//                           created successfully.
//                         </p>
//                       </section>
//                     </div>

//                     {/* STORE ADDRESS */}
                    
// <section>
//   <h2 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
//     <MapPin size={19} />
//     Store Address & Location
//   </h2>

//   {/* CITY AND LANDMARK - TOP */}
//   <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//     <div className="relative min-w-0">
//       <label
//         htmlFor="city"
//         className="mb-1.5 block text-sm font-bold text-theme-ink"
//       >
//         City / Town *
//       </label>

//       <input
//         id="city"
//         name="city"
//         type="text"
//         value={form.city}
//         onChange={updateField}
//         onFocus={() => {
//           if (citySearchQuery.trim().length >= 2 || form.city.trim().length >= 2) {
//             setCitySearchQuery(form.city);
//             setCityDropdownOpen(true);
//           }
//         }}
//         onBlur={() => {
//           window.setTimeout(() => setCityDropdownOpen(false), 150);
//         }}
//         onKeyDown={(event) => {
//           if (event.key === "Escape") {
//             setCityDropdownOpen(false);
//           } else if (
//             event.key === "Enter" &&
//             cityDropdownOpen &&
//             citySuggestions.length > 0
//           ) {
//             event.preventDefault();
//             void handleSelectCitySuggestion(citySuggestions[0]);
//           }
//         }}
//         placeholder="Enter city name (e.g. Visakhapatnam)"
//         autoComplete="off"
//         required
//         className={`${inputClass} ${
//           errors.city ? "border-red-400 focus:border-red-500" : ""
//         }`}
//       />

//       {errors.city && (
//         <p className="mt-1 text-xs text-red-600">{errors.city}</p>
//       )}

//       {cityDropdownOpen && citySearchQuery.trim().length >= 2 && (
//         <div className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-theme-border bg-white shadow-lg">
//           {loadingCitySuggestions && (
//             <div className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-theme-ink-muted">
//               <LoaderCircle size={14} className="animate-spin text-theme-primary" />
//               Fetching matching locations...
//             </div>
//           )}

//           {!loadingCitySuggestions && citySuggestionsError && (
//             <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs text-red-600">
//               <span>Unable to fetch locations.</span>
//               <button
//                 type="button"
//                 onMouseDown={(e) => e.preventDefault()}
//                 onClick={retryCitySuggestions}
//                 className="font-bold underline"
//               >
//                 Retry
//               </button>
//             </div>
//           )}

//           {!loadingCitySuggestions &&
//             !citySuggestionsError &&
//             citySuggestions.length === 0 && (
//               <p className="px-3.5 py-2.5 text-xs text-theme-ink-muted">
//                 No matching locations found.
//               </p>
//             )}

//           {!loadingCitySuggestions &&
//             citySuggestions.map((item) => (
//               <button
//                 key={item.key}
//                 type="button"
//                 onMouseDown={(e) => e.preventDefault()}
//                 onClick={() => void handleSelectCitySuggestion(item)}
//                 className="flex w-full items-start gap-2.5 border-b border-theme-border/40 px-3.5 py-2.5 text-left transition last:border-b-0 hover:bg-theme-surface-alt"
//               >
//                 <MapPin
//                   size={15}
//                   className="mt-0.5 shrink-0 text-theme-primary"
//                 />
//                 <span className="min-w-0">
//                   <span className="block truncate text-xs font-bold text-theme-ink">
//                     {item.mainText}
//                   </span>
//                   {item.secondaryText && (
//                     <span className="block truncate text-[11px] text-theme-ink-muted">
//                       {item.secondaryText}
//                     </span>
//                   )}
//                 </span>
//               </button>
//             ))}
//         </div>
//       )}
//     </div>

//     <Field
//       label="Landmark"
//       name="landmark"
//       value={form.landmark}
//       onChange={updateField}
//       placeholder="Near bus stand"
//     />

//     {/* FRANCHISE OWNER DROPDOWN */}
//     <div>
//       <label
//         htmlFor="franchiseId"
//         className="mb-1.5 block text-sm font-bold"
//       >
//         Franchise Owner *
//       </label>

//       <select
//         id="franchiseId"
//         name="franchiseId"
//         value={form.franchiseId}
//         onChange={updateField}
//         disabled={
//           loadingOwners ||
//           geocoding ||
//           !form.city.trim() ||
//           owners.length === 0
//         }
//         className={inputClass}
//       >
//         <option value="">
//           {geocoding
//             ? "Finding city coordinates..."
//             : loadingOwners
//               ? "Loading franchise owners..."
//               : !form.city.trim()
//                 ? "Enter city first"
//                 : owners.length === 0
//                   ? "No franchise owners found"
//                   : "Select franchise owner"}
//         </option>

//         {owners.map((owner) => {
//           const id = getFranchiseId(owner);

//           return (
//             <option key={id} value={id}>
//               {owner.name ||
//                 owner.userName ||
//                 owner.fullName ||
//                 owner.franchiseName ||
//                 `Franchise ${id}`}
//             </option>
//           );
//         })}
//       </select>

//       {loadingOwners && (
//         <p className="mt-1 text-xs text-theme-primary">
//           <LoaderCircle
//             size={13}
//             className="mr-1 inline animate-spin"
//           />
//           Finding owners for {form.city}...
//         </p>
//       )}

//       {!loadingOwners && owners.length > 0 && (
//         <p className="mt-1 text-xs text-green-700">
//           {owners.length} franchise owner(s) found.
//         </p>
//       )}

//       {errors.franchiseId && (
//         <p className="mt-1 text-xs text-red-600">
//           {errors.franchiseId}
//         </p>
//       )}

//       {!loadingOwners && lookupError && (
//         <p className="mt-1 text-xs text-red-600">
//           {lookupError}
//         </p>
//       )}
//     </div>


//   </div>

//   {/* COMPLETE ADDRESS - BELOW */}
//   <div className="mt-4">
//     <label
//       htmlFor="address"
//       className="mb-1.5 block text-sm font-bold"
//     >
//       Complete Address *
//     </label>

//     <textarea
//       id="address"
//       name="address"
//       rows={2}
//       maxLength={500}
//       value={form.address}
//       onChange={updateField}
//       placeholder="Enter street, area, building and PIN code"
//       className={`${inputClass} resize-y ${
//         errors.address ? "border-red-400" : ""
//       }`}
//     />

//     {errors.address && (
//       <p className="mt-1 text-xs text-red-600">
//         {errors.address}
//       </p>
//     )}

//     <p className="mt-1 text-[11px] text-theme-ink-muted">
//       {geocoding
//         ? "Finding city coordinates..."
//         : "Enter your city to find its coordinates and nearby franchise owners."}
//     </p>
//   </div>
// </section>


//                   </div>

//                   {/* RIGHT SIDE MAP */}
//                   <aside className="min-w-0 self-stretch">
//                                       <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-theme-border bg-white shadow-sm">
//                                         <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme-border px-4 py-3">
//                                           <h2 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                                             <MapPin size={19} />
//                                             Your Location
//                                           </h2>
                  
//                                           <button
//                                             type="button"
//                                             onClick={useMyLocation}
//                                             disabled={locationLoading}
//                                             className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark transition hover:bg-theme-surface disabled:opacity-60"
//                                           >
//                                             {locationLoading ? (
//                                               <LoaderCircle
//                                                 size={14}
//                                                 className="animate-spin"
//                                               />
//                                             ) : (
//                                               <Navigation size={14} />
//                                             )}
                  
//                                             {locationLoading ? "Finding..." : "Use My Location"}
//                                           </button>
//                                         </div>
                  
//                                         <p className="px-4 pt-3 text-xs leading-5 text-theme-ink-muted">
//                                           Enter your city or click anywhere on the map to
//                                           select your store location.
//                                         </p>
                  
//                                         <div className="min-h-[260px] w-full flex-1 sm:min-h-[300px] lg:min-h-0">
//                                           {useGoogleMaps ? (
//                                             <GoogleMap
//                                               defaultCenter={DEFAULT_CENTER}
//                                               defaultZoom={DEFAULT_ZOOM}
//                                               mapId="DEMO_MAP_ID"
//                                               gestureHandling="greedy"
//                                               clickableIcons={false}
//                                               streetViewControl={false}
//                                               mapTypeControl={false}
//                                               fullscreenControl={true}
//                                               draggableCursor="crosshair"
//                                               internalUsageAttributionIds={[
//                                                 "gmp_mcp_codeassist_v1_aistudio",
//                                               ]}
//                                               onCameraChanged={(ev) => {
//                                                 if (typeof ev.detail?.zoom === "number") {
//                                                   currentZoomRef.current = ev.detail.zoom;
//                                                 }
//                                               }}
//                                               onClick={handleMapClick}
//                                               className="h-full w-full"
//                                               style={{ width: "100%", height: "100%" }}
//                                             >
//                                               <MapCameraSync
//                                                 cameraSeq={cameraState.seq}
//                                                 cameraLat={cameraState.lat}
//                                                 cameraLng={cameraState.lng}
//                                                 cameraZoom={cameraState.zoom}
//                                                 viewportRef={pendingViewportRef}
//                                                 currentZoomRef={currentZoomRef}
//                                               />
                  
//                                               {hasValidCoordinates && (
//                                                 <AdvancedMarker
//                                                   position={{
//                                                     lat: Number(coordinates.latitude),
//                                                     lng: Number(coordinates.longitude),
//                                                   }}
//                                                   draggable
//                                                   onDragEnd={(event) => {
//                                                     const lat =
//                                                       typeof event.latLng?.lat === "function"
//                                                         ? event.latLng.lat()
//                                                         : event.latLng?.lat;
//                                                     const lng =
//                                                       typeof event.latLng?.lng === "function"
//                                                         ? event.latLng.lng()
//                                                         : event.latLng?.lng;
//                                                     if (
//                                                       typeof lat === "number" &&
//                                                       typeof lng === "number"
//                                                     ) {
//                                                       void applyMapLocation(lat, lng);
//                                                     }
//                                                   }}
//                                                   title="Selected store location"
//                                                 >
//                                                   <Pin
//                                                     background="#006B63"
//                                                     borderColor="#004B45"
//                                                     glyphColor="#FFFFFF"
//                                                   />
//                                                 </AdvancedMarker>
//                                               )}
//                                             </GoogleMap>
//                                           ) : (
//                                             <MapContainer
//                                               center={leafletPosition}
//                                               zoom={hasValidCoordinates ? 15 : DEFAULT_ZOOM}
//                                               scrollWheelZoom
//                                               className="z-0 h-full w-full"
//                                             >
//                                               <TileLayer
//                                                 attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                                                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                                               />
                  
//                                               <LeafletRecenterMap
//                                                 cameraSeq={cameraState.seq}
//                                                 cameraLat={cameraState.lat}
//                                                 cameraLng={cameraState.lng}
//                                                 cameraZoom={cameraState.zoom}
//                                               />
                  
//                                               <LeafletClickHandler onPick={applyMapLocation} />
                  
//                                               {hasValidCoordinates && (
//                                                 <Marker
//                                                   position={leafletPosition}
//                                                   icon={markerIcon}
//                                                   draggable
//                                                   eventHandlers={{
//                                                     dragend: (event) => {
//                                                       const pos = event.target?.getLatLng?.();
//                                                       if (
//                                                         typeof pos?.lat === "number" &&
//                                                         typeof pos?.lng === "number"
//                                                       ) {
//                                                         void applyMapLocation(pos.lat, pos.lng);
//                                                       }
//                                                     },
//                                                   }}
//                                                 />
//                                               )}
//                                             </MapContainer>
//                                           )}
//                                         </div>
                  
//                                         <div className="bg-theme-surface-alt p-3">
//                                           <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
//                                             <MapPin size={16} />
//                                             Location Details
//                                           </h3>
                  
//                                           {coordinates.latitude &&
//                                           coordinates.longitude ? (
//                                             <div className="space-y-1 text-xs text-theme-primary-dark">
//                                               <p>
//                                                 <strong>Latitude:</strong>{" "}
//                                                 {Number(coordinates.latitude).toFixed(7)}
//                                               </p>
                  
//                                               <p>
//                                                 <strong>Longitude:</strong>{" "}
//                                                 {Number(coordinates.longitude).toFixed(7)}
//                                               </p>
                  
//                                               <p className="pt-1 text-[11px] text-theme-ink-muted">
//                                                 Map pin selected. Please verify the address
//                                                 before submitting.
//                                               </p>
//                                             </div>
//                                           ) : (
//                                             <p className="text-xs leading-5 text-theme-primary-dark">
//                                               Enter your city or select a point on the map
//                                               to add location details.
//                                             </p>
//                                           )}
//                                         </div>
//                                       </div>
//                                     </aside>
//                 </div>

//                 {/* STATUS MESSAGE */}
//                 {(message || lookupError) && (
//                   <div
//                     role="alert"
//                     className="mt-6 rounded-xl border border-theme-border bg-theme-surface-alt p-3.5 text-sm font-medium text-theme-primary-dark"
//                   >
//                     {message || lookupError}
//                   </div>
//                 )}

//                 {/* BOTTOM INFORMATION + BUTTONS */}
//                 <div className="mt-3 flex flex-col gap-3 border-t border-theme-border pt-5 sm:flex-row sm:items-center sm:justify-between">
//                   <p className="text-left text-xs leading-5 text-theme-ink-muted sm:max-w-[55%]">
//                     Phone Number 1 becomes the store owner's login
//                     username and password when the backend creates the
//                     store account.
//                   </p>

//                   <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//                     <button
//                       type="button"
//                       onClick={() => navigate("/store-registration")}
//                       disabled={submitting}
//                       className="rounded-xl border border-theme-border px-6 py-2.5 text-sm font-bold text-theme-ink-muted transition hover:bg-theme-surface"
//                     >
//                       Cancel
//                     </button>

//                     <button
//                       type="submit"
//                       disabled={
//                         submitting ||
//                         imageUploading ||
//                         locationLoading ||
//                         geocoding ||
//                         loadingLookups ||
//                         loadingOwners ||
//                         categories.length === 0 ||
//                         owners.length === 0
//                       }
//                       className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-7 py-3 text-sm font-bold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
//                     >
//                       {submitting ? (
//                         <>
//                           <LoaderCircle
//                             size={17}
//                             className="animate-spin"
//                           />
//                           Registering Store...
//                         </>
//                       ) : (
//                         <>
//                           <Send size={17} />
//                           Register Store
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             )}
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }




import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Store,
  MapPin,
  Navigation,
  LoaderCircle,
  Send,
  CheckCircle2,
  ImagePlus,
  Upload,
  X,
  ChevronDown,
} from "lucide-react";

import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMap as useGoogleMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";

import {
  MapContainer,
  Marker,
  TileLayer,
  useMap as useLeafletMap,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { API_BASE_URL, apiRequest } from "../api/apiConfig";
import { getAllFranchiseOwners, getFranchiseOwners } from "../api/franchiseOwnerApi";
import { uploadStoreImage } from "../api/storeApi";

const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

const DEFAULT_CENTER = { lat: 20.5937, lng: 78.9629 };
const DEFAULT_ZOOM = 5;

const markerIcon = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const initialForm = {
  storeName: "",
  ownerName: "",
  email: "",
  phoneOne: "",
  sectionId: "",
  address: "",
  city: "",
  landmark: "",
  radius: "5",
  dCharge: "30",
  free_delivery_min: "299",
  deliveryTime: "20 - 30 mins",
  franchiseId: "",
  createdBy: "",
  gstNumber: "",
  fssai: "",
  isVeg: "YES",
  storeType: "NEAR_BY",
  // Seller agreements shown next to the Register button.
  acceptSellerTerms: false,
  acceptSellerPrivacy: false,
  marketingConsent: false, // optional, not selected by default
};

// Agreement checkboxes shown above the Register button.
const SELLER_AGREEMENTS = [
  {
    name: "acceptSellerTerms",
    required: true,
    before: "I am authorised to represent this business and I agree to the ",
    linkText: "Seller / Marketplace Terms & Conditions",
    to: "/seller-terms",
    error: "Please accept the Seller / Marketplace Terms & Conditions.",
  },
  {
    name: "acceptSellerPrivacy",
    required: true,
    before: "I have read and understood the ",
    linkText: "Seller Privacy Notice",
    to: "/seller-privacy",
    error: "Please confirm that you have read the Seller Privacy Notice.",
  },
  {
    name: "marketingConsent",
    required: false,
    before: "I agree to receive promotional communications as described in the ",
    linkText: "Seller Marketing Communications Consent",
    to: "/seller-marketing-consent",
  },
];

// The form is saved here while the seller reads a policy page, and restored on return.
const DRAFT_KEY = "eatprotein.storeRegistrationDraft";

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

const inputClass =
  "w-full min-w-0 rounded-xl border border-theme-border bg-white px-3.5 py-2.5 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt disabled:cursor-not-allowed disabled:bg-gray-100";

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  required = false,
  maxLength,
  min,
  step,
  highlightClass = "",
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-bold text-theme-ink"
      >
        {label}
        {required && " *"}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        min={min}
        step={step}
        className={`${inputClass} ${
          error ? "border-red-400 focus:border-red-500" : ""
        } ${highlightClass}`}
      />

      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}

// ---------- Duplicate mobile number check ----------
// Phone Number 1 is the store owner's login, so it must not already belong to
// a registered store. Existing numbers come from two places: each store's
// contact numbers (/Store/list) and the STORE-role login accounts.
const STORE_OWNER_ROLE_ID = 4;

const DUPLICATE_PHONE_MESSAGE =
  "This mobile number is already registered with another store. Please use a different number.";

// Saved numbers are not always clean ("98765 43210", "+919876543210",
// "9876543210 or 9123456789"), so reduce each one to its last 10 digits.
function extractMobileNumbers(raw) {
  if (raw === null || raw === undefined) return [];

  return String(raw)
    .split(/\s*(?:\bor\b|&|,|\/|;|\|)\s*/i)
    .map((part) => part.replace(/\D/g, ""))
    .filter((digits) => digits.length >= 10)
    .map((digits) => digits.slice(-10));
}

async function fetchRegisteredMobileNumbers() {
  const [storesResponse, storeUsersResponse] = await Promise.all([
    apiRequest("/Store/list"),
    apiRequest(`/User/listUsers?role=${STORE_OWNER_ROLE_ID}`),
  ]);

  const numbers = new Set();

  getListFromResponse(storesResponse).forEach((store) => {
    extractMobileNumbers(store?.contact_one).forEach((n) => numbers.add(n));
    extractMobileNumbers(store?.contact_two).forEach((n) => numbers.add(n));
  });

  getListFromResponse(storeUsersResponse).forEach((user) => {
    extractMobileNumbers(user?.phone).forEach((n) => numbers.add(n));
  });

  return numbers;
}

function getListFromResponse(response) {
  if (Array.isArray(response)) return response;

  const candidates = [
    response?.result,
    response?.data,
    response?.result?.data,
    response?.data?.result,
    response?.result?.list,
    response?.data?.list,
    response?.list,
    response?.records,
    response?.items,
  ];

  return candidates.find(Array.isArray) || [];
}

const getCategoryId = (item) =>
  item?.id ?? item?.sectionId ?? item?.categoryId ?? item?.ID;

const getCategoryName = (item) =>
  item?.name ??
  item?.sectionName ??
  item?.categoryName ??
  item?.title ??
  "";

const getFranchiseId = (item) =>
  item?.id ?? item?.franchiseId ?? item?.franchise_id;

// How many franchise owners to offer when none is close to the store.
const NEAREST_FRANCHISE_LIMIT = 5;

// Straight-line distance between two points, in km.
function distanceKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const normalizeCityName = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const isActiveFranchiseOwner = (owner) =>
  String(owner?.status || "ACTIVE").toUpperCase() === "ACTIVE" &&
  String(owner?.db_status || "AVAILABLE").toUpperCase() === "AVAILABLE";

// Used when the nearby search finds nothing: active franchise owners whose
// city matches the searched city, otherwise the nearest ones by distance.
// Each result gets a `distanceKm` so the dropdown can show how far it is.
function findFallbackFranchiseOwners(allOwners, latitude, longitude, cityLabel) {
  const lat = Number(latitude);
  const lng = Number(longitude);
  const hasPoint = Number.isFinite(lat) && Number.isFinite(lng);

  const withDistance = allOwners.filter(isActiveFranchiseOwner).map((owner) => {
    const ownerLat = Number(owner.latitude);
    const ownerLng = Number(owner.longitude);
    const km =
      hasPoint && Number.isFinite(ownerLat) && Number.isFinite(ownerLng)
        ? distanceKm(lat, lng, ownerLat, ownerLng)
        : null;
    return { ...owner, distanceKm: km };
  });

  const byDistance = (a, b) =>
    (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity);

  const wantedCity = normalizeCityName(cityLabel);
  const sameCity = wantedCity
    ? withDistance.filter((owner) => normalizeCityName(owner.city) === wantedCity)
    : [];

  if (sameCity.length) {
    return { owners: sameCity.sort(byDistance), match: "city" };
  }

  const nearest = withDistance
    .filter((owner) => owner.distanceKm !== null)
    .sort(byDistance)
    .slice(0, NEAREST_FRANCHISE_LIMIT);

  return { owners: nearest, match: nearest.length ? "nearest" : "none" };
}

function formatKm(km) {
  if (!Number.isFinite(km)) return "";
  return km < 10 ? `${km.toFixed(1)} km away` : `${Math.round(km)} km away`;
}

function validate(form, categories, owners) {
  const errors = {};

  const phoneOne = form.phoneOne.replace(/\D/g, "");

  if (form.storeName.trim().length < 2)
    errors.storeName = "Enter a valid store name.";

  if (form.ownerName.trim().length < 2)
    errors.ownerName = "Enter the owner's name.";

  if (!/^[6-9]\d{9}$/.test(phoneOne))
    errors.phoneOne = "Enter a valid 10-digit Indian mobile number.";

  if (
    !form.sectionId ||
    !categories.some(
      (item) => String(getCategoryId(item)) === String(form.sectionId)
    )
  )
    errors.sectionId = "Select one store category.";

  if (form.address.trim().length < 5)
    errors.address = "Enter the complete store address.";

  if (form.city.trim().length < 2)
    errors.city = "Enter the store city.";


  if (
    !form.franchiseId ||
    !owners.some(
      (owner) => String(getFranchiseId(owner)) === String(form.franchiseId)
    )
  )
    errors.franchiseId = "Select a valid franchise.";

  if (
    form.gstNumber &&
    !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(
      form.gstNumber.trim().toUpperCase()
    )
  )
    errors.gstNumber = "Enter a valid 15-character GSTIN.";

  if (form.fssai && !/^\d{14}$/.test(form.fssai.trim()))
    errors.fssai = "Enter a valid 14-digit FSSAI number.";

  SELLER_AGREEMENTS.forEach((agreement) => {
    if (agreement.required && !form[agreement.name])
      errors[agreement.name] = agreement.error;
  });

  return errors;
}

function extractAddressParts(components = []) {
  const getByType = (types, excludeValue = "") => {
    const normalizedExclude = excludeValue.trim().toLowerCase();
    for (const type of types) {
      const match = components.find((item) => {
        if (!item?.types?.includes(type)) return false;
        const val =
          item.long_name ||
          item.longText ||
          item.short_name ||
          item.shortText ||
          "";
        return Boolean(val && val.trim().toLowerCase() !== normalizedExclude);
      });
      if (match) {
        return (
          match.long_name ||
          match.longText ||
          match.short_name ||
          match.shortText ||
          ""
        );
      }
    }
    return "";
  };

  const city = getByType([
    "locality",
    "postal_town",
    "administrative_area_level_3",
    "administrative_area_level_2",
    "sublocality_level_1",
    "sublocality",
    "administrative_area_level_1",
  ]);

  const landmark = getByType(
    [
      "point_of_interest",
      "establishment",
      "premise",
      "subpremise",
      "neighborhood",
      "sublocality_level_3",
      "sublocality_level_2",
      "sublocality_level_1",
      "sublocality",
      "administrative_area_level_4",
      "route",
    ],
    city
  );

  return { city, landmark };
}

function extractNominatimAddressParts(addressObj = {}) {
  const city =
    addressObj.city ||
    addressObj.town ||
    addressObj.village ||
    addressObj.municipality ||
    addressObj.state_district ||
    addressObj.county ||
    addressObj.suburb ||
    addressObj.state ||
    "";

  const landmarkCandidate =
    addressObj.amenity ||
    addressObj.shop ||
    addressObj.tourism ||
    addressObj.leisure ||
    addressObj.office ||
    addressObj.historic ||
    addressObj.building ||
    addressObj.neighbourhood ||
    addressObj.quarter ||
    addressObj.suburb ||
    addressObj.residential ||
    addressObj.hamlet ||
    addressObj.road ||
    "";

  const landmark =
    landmarkCandidate &&
    landmarkCandidate.trim().toLowerCase() !== city.trim().toLowerCase()
      ? landmarkCandidate
      : "";

  return { city, landmark };
}

async function reverseGeocodeNominatim(latitude, longitude) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      latitude
    )}&lon=${encodeURIComponent(
      longitude
    )}&addressdetails=1&zoom=18&accept-language=en`,
    {
      headers: { Accept: "application/json" },
    }
  );

  if (!response.ok) throw new Error("Address lookup failed.");

  return response.json();
}

function joinUniqueParts(parts) {
  const seen = new Set();
  return parts
    .map((part) => (part || "").trim())
    .filter((part) => {
      const key = part.toLowerCase();
      if (!part || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .join(", ");
}

function buildNominatimAddress(addressObj = {}, fallback = "") {
  const street = [addressObj.house_number, addressObj.road]
    .filter(Boolean)
    .join(" ");

  const formatted = joinUniqueParts([
    addressObj.building || addressObj.amenity || addressObj.shop,
    street,
    addressObj.neighbourhood || addressObj.quarter,
    addressObj.suburb || addressObj.hamlet,
    addressObj.city ||
      addressObj.town ||
      addressObj.village ||
      addressObj.municipality,
    addressObj.state_district || addressObj.county,
    addressObj.state,
  ]);

  const withPin = addressObj.postcode
    ? `${formatted}${formatted ? " - " : ""}${addressObj.postcode}`
    : formatted;

  return withPin || fallback;
}

// Reverse geocode a point into { address, city, landmark }.
// Tries Google first (when available) and falls back to OpenStreetMap, so
// the form is still filled when the Google Geocoding API is not enabled.
// Google result types that describe an exact spot (building, street, place).
const PRECISE_GEOCODE_TYPES = [
  "street_address",
  "premise",
  "subpremise",
  "route",
  "establishment",
  "point_of_interest",
  "intersection",
];

// Plus codes such as "WX7V+934" are not useful in a written address.
const PLUS_CODE_PATTERN = /\b[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,3}\b/i;

function stripPlusCode(address = "") {
  return address
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part && !PLUS_CODE_PATTERN.test(part))
    .join(", ");
}

// Picks the most precise, readable Google result: the closest result that has
// a real street or building address (no plus code), else the closest result.
function pickBestGeocodeResult(results = []) {
  const usable = results.filter(
    (item) => item?.formatted_address && !item?.types?.includes("plus_code")
  );
  const isPrecise = (item) =>
    (item.types || []).some((type) => PRECISE_GEOCODE_TYPES.includes(type));

  return (
    usable.find(
      (item) => isPrecise(item) && !PLUS_CODE_PATTERN.test(item.formatted_address)
    ) ||
    usable.find(isPrecise) ||
    usable[0] ||
    results[0]
  );
}

async function reverseGeocodeLocation(
  latitude,
  longitude,
  { useGoogle, geocodingLib, placeId = "" }
) {
  if (useGoogle) {
    try {
      const lib =
        geocodingLib ||
        (await window.google?.maps?.importLibrary?.("geocoding"));

      if (lib?.Geocoder) {
        const geocoder = new lib.Geocoder();

        // When a named place on the map was clicked, look it up by its id
        // for its exact address; otherwise geocode the clicked point.
        let results = [];
        if (placeId) {
          try {
            ({ results } = await geocoder.geocode({ placeId }));
          } catch (placeError) {
            console.warn("Place id lookup failed, using the point:", placeError);
            results = [];
          }
        }
        if (!Array.isArray(results) || !results.length) {
          ({ results } = await geocoder.geocode({
            location: { lat: latitude, lng: longitude },
          }));
        }

        if (Array.isArray(results) && results.length) {
          const primaryResult = pickBestGeocodeResult(results);

          const allComponents = results.flatMap(
            (item) => item?.address_components || []
          );

          const parts = extractAddressParts([
            ...(primaryResult?.address_components || []),
            ...allComponents,
          ]);

          const address = stripPlusCode(primaryResult?.formatted_address || "")
            .replace(/,\s*India$/i, "")
            .trim();

          if (address || parts.city) {
            return { address, city: parts.city, landmark: parts.landmark };
          }
        }
      }
    } catch (error) {
      console.warn(
        "Google reverse geocoding failed, falling back to OpenStreetMap:",
        error
      );
    }
  }

  const result = await reverseGeocodeNominatim(latitude, longitude);
  const addressObj = result?.address || {};
  const parts = extractNominatimAddressParts(addressObj);

  // The nearest named OSM feature (shop, school, temple...) makes a good landmark.
  const featureName = (result?.name || "").trim();
  const isAreaFeature = ["boundary", "place", "highway"].includes(
    result?.category
  );
  const osmLandmark =
    featureName &&
    !isAreaFeature &&
    featureName.toLowerCase() !== parts.city.trim().toLowerCase()
      ? featureName
      : parts.landmark;

  return {
    address: buildNominatimAddress(addressObj, result?.display_name || ""),
    city: parts.city,
    landmark: osmLandmark,
  };
}

const LANDMARK_SKIP_TYPES = new Set([
  "locality",
  "political",
  "sublocality",
  "administrative_area_level_1",
  "administrative_area_level_2",
  "route",
  "plus_code",
]);

// Finds the nearest named place (shop, school, temple, bus stand...) around a
// point using Google Places "search nearby". Returns "" if nothing is found
// or the Places API is unavailable.
async function findNearbyLandmarkGoogle(latitude, longitude, placesLib) {
  try {
    const lib =
      placesLib || (await window.google?.maps?.importLibrary?.("places"));
    if (!lib?.Place?.searchNearby) return "";

    const { places } = await lib.Place.searchNearby({
      fields: ["displayName", "types"],
      locationRestriction: {
        center: { lat: latitude, lng: longitude },
        radius: 250,
      },
      maxResultCount: 10,
      rankPreference: lib.SearchNearbyRankPreference?.DISTANCE,
      language: "en",
      region: "in",
    });

    const match = (places || []).find(
      (place) =>
        place?.displayName &&
        !(place.types || []).some((type) => LANDMARK_SKIP_TYPES.has(type))
    );

    return match?.displayName?.trim() || "";
  } catch (error) {
    console.warn("Nearby landmark lookup failed:", error);
    return "";
  }
}

function formatLandmark(name, city = "") {
  const clean = (name || "").trim();
  if (!clean) return "";
  if (clean.toLowerCase() === city.trim().toLowerCase()) return "";
  return /^near\b/i.test(clean) ? clean : `Near ${clean}`;
}

// "Use My Location" accuracy settings, in meters / milliseconds.
const LOCATION_GOOD_ACCURACY_M = 25; // stop early once this accurate
const LOCATION_ROUGH_ACCURACY_M = 300; // warn the user above this
const LOCATION_MAX_WAIT_MS = 12000; // keep improving for at most this long

// settlementsOnly: only cities, towns and villages (used for the franchise
// lookup). Set it to false to also find roads, streets and areas.
// near: { lat, lng } to rank results close to that point first.
async function searchLocationsNominatim(
  query,
  signal,
  limit = 6,
  { settlementsOnly = true, near = null } = {}
) {
  const params = new URLSearchParams({
    format: "jsonv2",
    limit: String(limit),
    addressdetails: "1",
    countrycodes: "in",
    "accept-language": "en",
    q: query,
  });
  if (settlementsOnly) params.set("featuretype", "settlement");

  const nearLat = Number(near?.lat);
  const nearLng = Number(near?.lng);
  if (near && Number.isFinite(nearLat) && Number.isFinite(nearLng)) {
    // Preferred (not strict) search area of roughly 50 km around the point.
    const d = 0.5;
    params.set(
      "viewbox",
      `${nearLng - d},${nearLat + d},${nearLng + d},${nearLat - d}`
    );
  }

  const url = `https://nominatim.openstreetmap.org/search?${params.toString()}`;

  const response = await fetch(url, {
    signal,
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error("Unable to find the location.");
  }

  const results = await response.json();
  return Array.isArray(results) ? results : [];
}

function MapCameraSync({
  cameraSeq,
  cameraLat,
  cameraLng,
  cameraZoom,
  viewportRef,
  currentZoomRef,
}) {
  const map = useGoogleMap();

  useEffect(() => {
    if (!map || cameraSeq === 0) return;

    if (viewportRef.current) {
      map.fitBounds(viewportRef.current);
      viewportRef.current = null;
      return;
    }

    map.panTo({ lat: cameraLat, lng: cameraLng });
    const targetZoom = Math.max(currentZoomRef.current || 0, cameraZoom);
    map.setZoom(targetZoom);
  }, [map, cameraSeq, cameraLat, cameraLng, cameraZoom, viewportRef, currentZoomRef]);

  return null;
}

function LeafletRecenterMap({ cameraSeq, cameraLat, cameraLng, cameraZoom }) {
  const map = useLeafletMap();

  useEffect(() => {
    if (!map || cameraSeq === 0) return;
    if (!Number.isFinite(cameraLat) || !Number.isFinite(cameraLng)) return;
    const targetZoom = Math.max(map.getZoom() || 0, cameraZoom || 15);
    map.flyTo([cameraLat, cameraLng], targetZoom, { duration: 0.8 });
  }, [map, cameraSeq, cameraLat, cameraLng, cameraZoom]);

  return null;
}

function LeafletClickHandler({ onPick }) {
  useMapEvents({
    click(event) {
      void onPick(event.latlng.lat, event.latlng.lng);
    },
  });

  return null;
}

function useCityAutocompleteSuggestions(
  inputString,
  enabled,
  useGoogleMode,
  biasPoint = null
) {
  const placesLib = useMapsLibrary("places");

  // Kept in a ref so moving the pin ranks the next search without re-running
  // the current one.
  const biasPointRef = useRef(biasPoint);
  biasPointRef.current = biasPoint;

  const sessionTokenRef = useRef(null);
  const lastFetchedKeyRef = useRef(null);
  const requestIdRef = useRef(0);
  const googleAutocompleteFailedRef = useRef(false);

  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const trimmed = inputString.trim();

  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return undefined;
    }

    if (useGoogleMode && !placesLib) {
      setIsLoading(false);
      return undefined;
    }

    if (trimmed.length < 2) {
      lastFetchedKeyRef.current = null;
      setSuggestions((prev) => (prev.length > 0 ? [] : prev));
      setError(null);
      setIsLoading(false);
      return undefined;
    }

    const modeKey = useGoogleMode ? "google" : "osm";
    const requestKey = `${modeKey}::${trimmed}::${retryCount}`;
    if (lastFetchedKeyRef.current === requestKey) return undefined;

    let cancelled = false;
    let completed = false;
    const controller = new AbortController();
    const activeRequestId = ++requestIdRef.current;

    const timerId = window.setTimeout(() => {
      if (cancelled) return;
      lastFetchedKeyRef.current = requestKey;
      setIsLoading(true);
      setError(null);

      // OpenStreetMap search. Used directly when Google is not available, and
      // as a fallback when Google Places autocomplete fails (for example when
      // the Places API (New) is not enabled for the API key).
      const runNominatimSearch = () =>
        searchLocationsNominatim(trimmed, controller.signal, 8, {
          settlementsOnly: false,
          near: biasPointRef.current,
        })
          .then((results) => {
            if (cancelled || activeRequestId !== requestIdRef.current) return;
            completed = true;
            setSuggestions(
              results.map((item) => {
                const displayName = item.display_name || "";
                const parts = displayName.split(",").map((p) => p.trim());
                const mainText = item.name || parts[0] || displayName;
                const secondaryText = parts.slice(1).join(", ");
                return {
                  source: "nominatim",
                  key: String(item.place_id || `${item.lat},${item.lon}`),
                  mainText,
                  secondaryText,
                  raw: item,
                };
              })
            );
            setIsLoading(false);
          })
          .catch((err) => {
            if (
              cancelled ||
              err?.name === "AbortError" ||
              activeRequestId !== requestIdRef.current
            ) {
              return;
            }
            completed = true;
            setSuggestions([]);
            setIsLoading(false);
            setError(err instanceof Error ? err : new Error(String(err)));
            console.error("Location search request failed:", err);
          });

      if (useGoogleMode && placesLib && !googleAutocompleteFailedRef.current) {
        const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new AutocompleteSessionToken();
        }

        const bias = biasPointRef.current;
        const biasLat = Number(bias?.lat);
        const biasLng = Number(bias?.lng);

        AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: trimmed,
          sessionToken: sessionTokenRef.current,
          // Cities and towns plus areas, roads and street addresses (max 5 types).
          includedPrimaryTypes: [
            "locality",
            "sublocality",
            "neighborhood",
            "route",
            "street_address",
          ],
          // Restrict suggestions to India.
          includedRegionCodes: ["in"],
          language: "en",
          ...(bias && Number.isFinite(biasLat) && Number.isFinite(biasLng)
            ? {
                locationBias: {
                  center: { lat: biasLat, lng: biasLng },
                  radius: 50000,
                },
              }
            : {}),
        })
          .then((res) => {
            if (cancelled || activeRequestId !== requestIdRef.current) return;
            const list = Array.isArray(res?.suggestions) ? res.suggestions : [];
            if (list.length === 0) {
              // Google found nothing: try OpenStreetMap before giving up.
              runNominatimSearch();
              return;
            }
            completed = true;
            setSuggestions(
              list
                .filter((item) => item?.placePrediction)
                .map((item) => {
                  const prediction = item.placePrediction;
                  const mainText =
                    prediction.mainText?.text || prediction.text?.text || "";
                  const secondaryText = prediction.secondaryText?.text || "";
                  const key =
                    prediction.placeId || prediction.text?.text || mainText;
                  return {
                    source: "google",
                    key,
                    mainText,
                    secondaryText,
                    raw: item,
                  };
                })
            );
            setIsLoading(false);
          })
          .catch((err) => {
            if (cancelled || activeRequestId !== requestIdRef.current) return;
            console.warn(
              "Google city autocomplete failed, falling back to OpenStreetMap:",
              err
            );
            // Skip Google for the rest of this session so typing stays fast.
            googleAutocompleteFailedRef.current = true;
            runNominatimSearch();
          });
        return;
      }

      runNominatimSearch();
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      controller.abort();
      if (!completed) {
        if (lastFetchedKeyRef.current === requestKey) {
          lastFetchedKeyRef.current = null;
        }
        setIsLoading(false);
      }
    };
  }, [enabled, useGoogleMode, placesLib, trimmed, retryCount]);

  const retry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    setError(null);
    setRetryCount((c) => c + 1);
  }, []);

  const resetSession = useCallback(() => {
    sessionTokenRef.current = null;
    lastFetchedKeyRef.current = null;
    setError(null);
    setSuggestions([]);
    setIsLoading(false);
  }, []);

  const clearSuggestions = useCallback(() => {
    setSuggestions([]);
  }, []);

  return {
    suggestions,
    isLoading,
    error,
    retry,
    resetSession,
    clearSuggestions,
  };
}

export default function StoreRegistrationForm() {
  if (!GOOGLE_MAPS_API_KEY) {
    return <StoreRegistrationFormInner mapsConfigured={false} />;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      language="en"
      region="IN"
      libraries={["places", "geocoding", "marker"]}
    >
      <StoreRegistrationFormInner mapsConfigured={true} />
    </APIProvider>
  );
}

function StoreRegistrationFormInner({ mapsConfigured }) {
  const navigate = useNavigate();
  const placesLib = useMapsLibrary("places");
  const geocodingLib = useMapsLibrary("geocoding");
  const apiStatus = useApiLoadingStatus();
  const googleMapsFailed =
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE;
  const useGoogleMaps = mapsConfigured && !googleMapsFailed;

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const [categories, setCategories] = useState([]);
  const [owners, setOwners] = useState([]);

  const [loadingLookups, setLoadingLookups] = useState(true);
  const [loadingOwners, setLoadingOwners] = useState(false);
  const [lookupError, setLookupError] = useState("");
  // Explains why the owners listed are not right next to the store.
  const [ownersNote, setOwnersNote] = useState("");

  const [coordinates, setCoordinates] = useState({
    latitude: "",
    longitude: "",
  });

  const [locationLoading, setLocationLoading] = useState(false);
  const [geocoding, setGeocoding] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Cached request for the set of mobile numbers already registered.
  const registeredPhonesRef = useRef(null);

  const loadRegisteredPhones = useCallback((fresh = false) => {
    if (fresh || !registeredPhonesRef.current) {
      registeredPhonesRef.current = fetchRegisteredMobileNumbers().catch(
        (error) => {
          registeredPhonesRef.current = null; // allow a retry
          throw error;
        }
      );
    }
    return registeredPhonesRef.current;
  }, []);

  // Status shown in the map panel: idle | loading | success | error
  const [locationStatus, setLocationStatus] = useState({
    type: "idle",
    text: "",
    address: "",
  });
  const [autoFilledFields, setAutoFilledFields] = useState([]);
  const [showLocationDetails, setShowLocationDetails] = useState(false);
  const reverseRequestIdRef = useRef(0);

  // "Use My Location" lookup in progress (watch id and its time limit).
  const locationWatchIdRef = useRef(null);
  const locationTimerRef = useRef(null);
  const stopLocationWatch = useCallback(() => {
    if (locationWatchIdRef.current !== null) {
      navigator.geolocation?.clearWatch(locationWatchIdRef.current);
      locationWatchIdRef.current = null;
    }
    if (locationTimerRef.current !== null) {
      window.clearTimeout(locationTimerRef.current);
      locationTimerRef.current = null;
    }
  }, []);
  useEffect(() => stopLocationWatch, [stopLocationWatch]);

  const [message, setMessage] = useState("");
  const [successStoreId, setSuccessStoreId] = useState("");

  // Store image upload states
  const [storeImage, setStoreImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [imageUploadStatus, setImageUploadStatus] = useState("idle");
  const [imageUploadError, setImageUploadError] = useState("");

  const [cameraState, setCameraState] = useState({
    seq: 0,
    lat: DEFAULT_CENTER.lat,
    lng: DEFAULT_CENTER.lng,
    zoom: DEFAULT_ZOOM,
  });
  const pendingViewportRef = useRef(null);
  const currentZoomRef = useRef(DEFAULT_ZOOM);

  const [cityQuery, setCityQuery] = useState("");
  const [citySearchQuery, setCitySearchQuery] = useState("");
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [cityLookupVersion, setCityLookupVersion] = useState(0);

  const skipCityGeocodeTargetRef = useRef(null);
  const lastGeocodedCityKeyRef = useRef(null);
  const ownersRequestIdRef = useRef(0);

  const {
    suggestions: citySuggestions,
    isLoading: loadingCitySuggestions,
    error: citySuggestionsError,
    retry: retryCitySuggestions,
    resetSession: resetCitySession,
    clearSuggestions: clearCitySuggestions,
  } = useCityAutocompleteSuggestions(
    citySearchQuery,
    cityDropdownOpen,
    useGoogleMaps,
    coordinates.latitude && coordinates.longitude
      ? { lat: coordinates.latitude, lng: coordinates.longitude }
      : null
  );

  const moveMapCamera = useCallback((lat, lng, zoom = 15, viewport = null) => {
    pendingViewportRef.current = viewport;
    setCameraState((prev) => ({
      seq: prev.seq + 1,
      lat: Number(lat),
      lng: Number(lng),
      zoom,
    }));
  }, []);

  // Generate and clean up the local image preview.
  useEffect(() => {
    if (!storeImage) {
      setImagePreview("");
      return undefined;
    }

    const previewUrl = URL.createObjectURL(storeImage);
    setImagePreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [storeImage]);

  // Load store categories
  useEffect(() => {
    let active = true;

    (async () => {
      setLoadingLookups(true);

      try {
        if (!API_BASE_URL) {
          throw new Error(
            "VITE_API_BASE_URL is not configured in your .env file."
          );
        }

        if (!API_ACCESS_KEY) {
          throw new Error("VITE_API_ACCESS_KEY is missing.");
        }

        // apiRequest adds the live API access-key header and handles HTTP/API errors.
        const result = await apiRequest("/Category/list");
        const list = getListFromResponse(result);

        if (!list.length) {
          throw new Error("The Category API returned no categories.");
        }

        if (active) setCategories(list);
      } catch (error) {
        if (active) {
          setLookupError(error.message || "Unable to load categories.");
        }
      } finally {
        if (active) setLoadingLookups(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Fills the dropdown from the full franchise list when the nearby search is
  // empty: owners in the same city first, otherwise the nearest ones.
  const applyFallbackOwners = useCallback(
    async (latitude, longitude, cityLabel, requestId) => {
      const allOwners = await getAllFranchiseOwners();
      if (requestId !== ownersRequestIdRef.current) return;

      const { owners: fallback, match } = findFallbackFranchiseOwners(
        allOwners,
        latitude,
        longitude,
        cityLabel
      );
      setOwners(fallback);

      const place = cityLabel || "this location";
      if (match === "city") {
        setOwnersNote(`Showing franchise owners registered in ${place}.`);
      } else if (match === "nearest") {
        setOwnersNote(
          `No EatProtein franchise in ${place} yet. Showing the nearest franchise owners.`
        );
      } else {
        setLookupError(`No franchise owners found for ${place}.`);
      }
    },
    []
  );

  const fetchOwnersForCoordinates = useCallback(
    async (latitude, longitude, cityLabel) => {
      const requestId = ++ownersRequestIdRef.current;
      setLoadingOwners(true);
      setLookupError("");
      setOwnersNote("");

      try {
        const result = await getFranchiseOwners(latitude, longitude);
        if (requestId !== ownersRequestIdRef.current) return;

        const list = getListFromResponse(result);

        if (list.length) {
          setOwners(list);
          return;
        }

        // No franchise close by: fall back to the same city, then the nearest.
        await applyFallbackOwners(latitude, longitude, cityLabel, requestId);
      } catch (error) {
        if (requestId !== ownersRequestIdRef.current) return;
        console.error("City franchise lookup error:", error);
        try {
          await applyFallbackOwners(latitude, longitude, cityLabel, requestId);
        } catch {
          if (requestId !== ownersRequestIdRef.current) return;
          setOwners([]);
          setLookupError(
            error.message ||
              "Unable to load franchise owners for this location."
          );
        }
      } finally {
        if (requestId === ownersRequestIdRef.current) {
          setLoadingOwners(false);
        }
      }
    },
    [applyFallbackOwners]
  );

  // CITY-BASED FRANCHISE OWNER LOOKUP (fallback if user types city without clicking a suggestion)
  useEffect(() => {
    const city = cityQuery.trim();

    if (
      skipCityGeocodeTargetRef.current &&
      city === skipCityGeocodeTargetRef.current.trim()
    ) {
      skipCityGeocodeTargetRef.current = null;
      return undefined;
    }

    if (city.length < 2) {
      lastGeocodedCityKeyRef.current = null;
      setOwners([]);
      setLoadingOwners(false);
      setGeocoding(false);
      return undefined;
    }

    if (useGoogleMaps && !geocodingLib) {
      return undefined;
    }

    const geocodeKey = `${useGoogleMaps ? "google" : "osm"}::${city}::${cityLookupVersion}`;
    if (lastGeocodedCityKeyRef.current === geocodeKey) {
      return undefined;
    }

    let active = true;
    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      lastGeocodedCityKeyRef.current = geocodeKey;
      setGeocoding(true);
      setLookupError("");

      try {
        let latitude = "";
        let longitude = "";
        let viewport = null;

        if (useGoogleMaps && geocodingLib) {
          const geocoder = new geocodingLib.Geocoder();
          const { results } = await geocoder.geocode({
            address: `${city}, India`,
            region: "IN",
          });

          if (!active) return;

          const firstResult = results?.[0];
          const loc = firstResult?.geometry?.location;

          if (!loc) {
            throw new Error(
              `No location found for ${city}. Please select a location from the list.`
            );
          }

          latitude = String(loc.lat());
          longitude = String(loc.lng());
          viewport = firstResult.geometry?.viewport ?? null;
        } else {
          const results = await searchLocationsNominatim(
            `${city}, India`,
            controller.signal,
            1
          );

          if (!active) return;

          const place = results?.[0];
          if (!place?.lat || !place?.lon) {
            throw new Error(
              `No location found for ${city}. Please enter a valid city name.`
            );
          }

          latitude = String(place.lat);
          longitude = String(place.lon);
        }

        setCoordinates({
          latitude,
          longitude,
        });

        moveMapCamera(
          Number(latitude),
          Number(longitude),
          useGoogleMaps ? 13 : 15,
          viewport
        );

        await fetchOwnersForCoordinates(latitude, longitude, city);
      } catch (error) {
        if (!active || error?.name === "AbortError") return;
        console.error("City geocode lookup error:", error);
        setOwners([]);
        setLookupError(
          error.message ||
            "Unable to find coordinates for this city."
        );
      } finally {
        if (active) {
          setGeocoding(false);
        }
      }
    }, 900);

    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [
    cityQuery,
    cityLookupVersion,
    useGoogleMaps,
    geocodingLib,
    moveMapCamera,
    fetchOwnersForCoordinates,
  ]);

  const handleSelectCitySuggestion = useCallback(
    async (item) => {
      if (!item) return;

      // Cancel any in-flight map reverse-geocode so it can't overwrite this choice.
      reverseRequestIdRef.current += 1;
      setLocationLoading(false);
      setLocationStatus({ type: "idle", text: "", address: "" });

      setCityDropdownOpen(false);
      setGeocoding(true);
      setLookupError("");
      setMessage("");

      try {
        if (item.source === "google") {
          const suggestion = item.raw;
          if (!placesLib || !suggestion?.placePrediction) return;

          const prediction = suggestion.placePrediction;
          const place = prediction.toPlace();

          await place.fetchFields({
            fields: [
              "displayName",
              "formattedAddress",
              "location",
              "viewport",
              "addressComponents",
            ],
          });

          resetCitySession();

          if (!place.location) {
            throw new Error("Selected location does not have coordinates.");
          }

          const latitude = String(place.location.lat());
          const longitude = String(place.location.lng());

          const { city: parsedCity, landmark: parsedLandmark } =
            extractAddressParts(place.addressComponents || []);

          const resolvedCity =
            parsedCity ||
            place.displayName ||
            prediction.mainText?.text ||
            prediction.text?.text ||
            "";

          skipCityGeocodeTargetRef.current = resolvedCity;
          setCityQuery(resolvedCity);
          setCitySearchQuery(resolvedCity);
          clearCitySuggestions();

          setForm((previous) => ({
            ...previous,
            city: resolvedCity || previous.city,
            landmark: parsedLandmark,
            address: place.formattedAddress || previous.address,
            franchiseId: "",
          }));

          setErrors((previous) => ({
            ...previous,
            address: place.formattedAddress ? "" : previous.address,
            city: "",
            landmark: "",
            franchiseId: "",
          }));

          setCoordinates({
            latitude,
            longitude,
          });

          moveMapCamera(
            Number(latitude),
            Number(longitude),
            place.viewport ? 13 : 14,
            place.viewport ?? null
          );

          await fetchOwnersForCoordinates(latitude, longitude, resolvedCity);
          return;
        }

        const place = item.raw;
        if (!place?.lat || !place?.lon) {
          throw new Error("Selected location does not have coordinates.");
        }

        const latitude = String(place.lat);
        const longitude = String(place.lon);
        const { city: parsedCity, landmark: parsedLandmark } =
          extractNominatimAddressParts(place.address || {});
        const resolvedCity = parsedCity || item.mainText || "";
        const resolvedAddress = place.display_name || "";

        resetCitySession();
        skipCityGeocodeTargetRef.current = resolvedCity;
        setCityQuery(resolvedCity);
        setCitySearchQuery(resolvedCity);
        clearCitySuggestions();

        setForm((previous) => ({
          ...previous,
          city: resolvedCity || previous.city,
          landmark: parsedLandmark,
          address: resolvedAddress || previous.address,
          franchiseId: "",
        }));

        setErrors((previous) => ({
          ...previous,
          address: resolvedAddress ? "" : previous.address,
          city: resolvedCity ? "" : previous.city,
          landmark: "",
          franchiseId: "",
        }));

        setCoordinates({
          latitude,
          longitude,
        });

        // Zoom in closer for a road, street or building than for a whole town.
        const isStreetLevel = Number(place.place_rank) >= 26;
        moveMapCamera(Number(latitude), Number(longitude), isStreetLevel ? 17 : 15);
        await fetchOwnersForCoordinates(latitude, longitude, resolvedCity);
      } catch (error) {
        console.error("Place selection failed:", error);
        setLookupError(
          error.message || "Unable to load details for the selected location."
        );
      } finally {
        setGeocoding(false);
      }
    },
    [
      placesLib,
      resetCitySession,
      clearCitySuggestions,
      moveMapCamera,
      fetchOwnersForCoordinates,
    ]
  );

  const toggleAgreement = (event) => {
    const { name, checked } = event.target;
    setForm((previous) => ({ ...previous, [name]: checked }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  // As soon as a complete mobile number is entered, warn if it is taken.
  useEffect(() => {
    const phone = form.phoneOne.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(phone)) return undefined;

    let cancelled = false;

    loadRegisteredPhones()
      .then((registered) => {
        if (!cancelled && registered.has(phone)) {
          setErrors((previous) => ({
            ...previous,
            phoneOne: DUPLICATE_PHONE_MESSAGE,
          }));
        }
      })
      .catch((error) => {
        // Not fatal here: the number is checked again on submit.
        console.error("Registered mobile number check failed:", error);
      });

    return () => {
      cancelled = true;
    };
  }, [form.phoneOne, loadRegisteredPhones]);

  const updateField = (event) => {
    const { name, value } = event.target;

    const nextValue =
      name === "email"
        ? value.toLowerCase()
        : name === "gstNumber"
          ? value.toUpperCase()
          : value;

    setForm((previous) => ({
      ...previous,
      [name]: nextValue,
      ...(name === "city" ? { franchiseId: "" } : {}),
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      ...(name === "city" ? { franchiseId: "" } : {}),
    }));

    if (name === "city") {
      reverseRequestIdRef.current += 1;
      setLocationLoading(false);
      setLocationStatus({ type: "idle", text: "", address: "" });
      skipCityGeocodeTargetRef.current = null;
      setCityQuery(value);
      setCitySearchQuery(value);
      setCityDropdownOpen(true);
      setOwners([]);

      setCoordinates({
        latitude: "",
        longitude: "",
      });

      setLookupError("");
      setCityLookupVersion((previous) => previous + 1);
    }

    setMessage("");
  };

  const selectCategory = (categoryId) => {
    setForm((previous) => ({
      ...previous,
      sectionId: String(categoryId),
    }));

    setErrors((previous) => ({
      ...previous,
      sectionId: "",
    }));

    setMessage("");
  };

  // Map location selection (click on map, drag pin, or Use My Location)
  const applyMapLocation = useCallback(
    async (latitude, longitude, options = {}) => {
      const latNum = Number(latitude);
      const lngNum = Number(longitude);
      if (!Number.isFinite(latNum) || !Number.isFinite(lngNum)) return;

      const {
        placeId = "",
        minZoom = 17,
        successMessage = "Address filled from the map. Please check it before submitting.",
        fallbackMessage = "Pin saved, but the address could not be found. Please type the address yourself.",
      } = options;

      // A manual pick (map click / pin drag) wins over a running
      // "Use My Location" lookup.
      stopLocationWatch();

      const lat = String(latNum);
      const lng = String(lngNum);
      const requestId = ++reverseRequestIdRef.current;
      const isStale = () => requestId !== reverseRequestIdRef.current;

      setCityDropdownOpen(false);
      clearCitySuggestions();

      setCoordinates({
        latitude: lat,
        longitude: lng,
      });

      moveMapCamera(
        latNum,
        lngNum,
        Math.max(currentZoomRef.current || 0, minZoom)
      );

      setLocationLoading(true);
      setMessage("");
      setLocationStatus({
        type: "loading",
        text: "Fetching address for the selected point...",
        address: "",
      });

      let resolvedCity = "";

      try {
        // Look up the address and the nearest named place at the same time.
        const [details, nearbyPlace] = await Promise.all([
          reverseGeocodeLocation(latNum, lngNum, {
            useGoogle: useGoogleMaps,
            geocodingLib,
            placeId,
          }),
          useGoogleMaps
            ? findNearbyLandmarkGoogle(latNum, lngNum, placesLib)
            : Promise.resolve(""),
        ]);
        if (isStale()) return;

        const detectedAddress = details.address || "";
        const detectedCity = details.city || "";
        const detectedLandmark =
          formatLandmark(nearbyPlace, detectedCity) ||
          formatLandmark(details.landmark, detectedCity);
        resolvedCity = detectedCity;

        if (!detectedAddress && !detectedCity) {
          throw new Error("No address found for this point.");
        }

        setForm((previous) => ({
          ...previous,
          address: detectedAddress || previous.address,
          city: detectedCity || previous.city,
          landmark: detectedLandmark,
          franchiseId: "",
        }));

        setErrors((previous) => ({
          ...previous,
          address: detectedAddress ? "" : previous.address,
          city: detectedCity ? "" : previous.city,
          landmark: "",
          franchiseId: "",
        }));

        if (detectedCity) {
          skipCityGeocodeTargetRef.current = detectedCity;
          setCityQuery(detectedCity);
          setCitySearchQuery(detectedCity);
        }

        const filled = ["address", "city", "landmark"].filter(
          (field) =>
            (field === "address" && detectedAddress) ||
            (field === "city" && detectedCity) ||
            (field === "landmark" && detectedLandmark)
        );
        setAutoFilledFields(filled);

        setLocationStatus({
          type: "success",
          text: successMessage,
          address: detectedAddress,
        });

        await fetchOwnersForCoordinates(lat, lng, resolvedCity);
      } catch (error) {
        if (isStale()) return;
        console.error("Reverse geocode error:", error);
        setLocationStatus({
          type: "error",
          text: fallbackMessage,
          address: "",
        });
        await fetchOwnersForCoordinates(lat, lng, resolvedCity);
      } finally {
        if (!isStale()) setLocationLoading(false);
      }
    },
    [
      useGoogleMaps,
      geocodingLib,
      placesLib,
      clearCitySuggestions,
      moveMapCamera,
      fetchOwnersForCoordinates,
      stopLocationWatch,
    ]
  );

  // Open a seller policy page in the same tab. The form is saved first so it can be
  // restored when the seller comes back (Back button or "Back to registration").
  const openPolicy = async (path) => {
    const draft = {
      form,
      coordinates,
      cityQuery,
      owners,
      ownersNote,
      locationStatus,
      zoom: currentZoomRef.current,
    };

    if (storeImage) {
      try {
        draft.image = {
          name: storeImage.name,
          type: storeImage.type,
          dataUrl: await readFileAsDataUrl(storeImage),
        };
      } catch {
        // Image could not be read; the rest of the form is still saved.
      }
    }

    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Storage full (usually a large photo): save the form without the photo.
      delete draft.image;
      try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch {
        // Storage unavailable; continue without a draft.
      }
    }

    navigate(path, { state: { fromRegistration: true } });
  };

  // Restore the saved form after returning from a policy page.
  useEffect(() => {
    let raw = null;
    try {
      raw = sessionStorage.getItem(DRAFT_KEY);
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      return undefined;
    }
    if (!raw) return undefined;

    let draft;
    try {
      draft = JSON.parse(raw);
    } catch {
      return undefined;
    }

    // Stop the city lookup from re-running (and clearing the franchise) for the restored city.
    if (draft.cityQuery) skipCityGeocodeTargetRef.current = draft.cityQuery;

    setForm({ ...initialForm, ...draft.form });
    setCityQuery(draft.cityQuery || "");
    setOwners(Array.isArray(draft.owners) ? draft.owners : []);
    setOwnersNote(draft.ownersNote || "");
    if (draft.locationStatus) setLocationStatus(draft.locationStatus);

    const lat = draft.coordinates?.latitude;
    const lng = draft.coordinates?.longitude;
    if (lat && lng) {
      setCoordinates({ latitude: lat, longitude: lng });
      currentZoomRef.current = draft.zoom || 15;
      moveMapCamera(lat, lng, draft.zoom || 15);
    }

    if (draft.image?.dataUrl) {
      fetch(draft.image.dataUrl)
        .then((response) => response.blob())
        .then((blob) =>
          setStoreImage(
            new File([blob], draft.image.name || "store-image", {
              type: draft.image.type || blob.type,
            })
          )
        )
        .catch(() => {});
    }

    // Bring the seller back to the agreements, next to the Register button.
    // (Not cancelled on cleanup, so it still runs under React StrictMode.)
    window.setTimeout(() => {
      document
        .getElementById("seller-agreements")
        ?.scrollIntoView({ behavior: "auto", block: "center" });
    }, 350);

    return undefined;
    // Run once when the form opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Remove the "auto-filled" highlight after a short moment.
  useEffect(() => {
    if (!autoFilledFields.length) return undefined;
    const timer = window.setTimeout(() => setAutoFilledFields([]), 2500);
    return () => window.clearTimeout(timer);
  }, [autoFilledFields]);

  const autoFillClass = (field) =>
    autoFilledFields.includes(field)
      ? "!border-theme-primary ring-4 ring-theme-primary/20 bg-theme-surface-alt/60"
      : "";

  const handleMapClick = useCallback(
    (event) => {
      const latLng = event.detail?.latLng;
      if (!latLng) return;
      const lat =
        typeof latLng.lat === "function" ? latLng.lat() : latLng.lat;
      const lng =
        typeof latLng.lng === "function" ? latLng.lng() : latLng.lng;
      if (typeof lat !== "number" || typeof lng !== "number") return;
      // Set when a named place (shop, temple, bus stand...) on the map is clicked.
      const placeId = event.detail?.placeId || "";
      void applyMapLocation(lat, lng, { placeId });
    },
    [applyMapLocation]
  );

  const useMyLocation = () => {
    const showLocationError = (text) =>
      setLocationStatus({ type: "error", text, address: "" });

    if (!navigator.geolocation) {
      showLocationError("Your browser does not support location. Pick a point on the map instead.");
      return;
    }

    if (typeof window !== "undefined" && window.isSecureContext === false) {
      showLocationError(
        "Your location only works over HTTPS. Pick a point on the map or type the address."
      );
      return;
    }

    // Stop any lookup that is still running from an earlier click.
    stopLocationWatch();

    setLocationLoading(true);
    setMessage("");
    setLocationStatus({
      type: "loading",
      text: "Finding your current location...",
      address: "",
    });

    // The first reading is often rough (Wi-Fi or mobile tower), and GPS
    // sharpens over a few seconds. So keep listening for a short while, move
    // the pin as readings improve, and use the most accurate one.
    let best = null;
    let finished = false;

    const formatAccuracy = (meters) =>
      meters >= 1000
        ? `about ${(meters / 1000).toFixed(1)} km`
        : `about ${Math.max(1, Math.round(meters))} m`;

    const finish = () => {
      if (finished) return;
      finished = true;
      stopLocationWatch();

      if (!best) return;
      const { latitude, longitude, accuracy } = best;

      let successMessage;
      if (accuracy > LOCATION_ROUGH_ACCURACY_M) {
        successMessage =
          `Only an approximate location was found (accurate to ${formatAccuracy(accuracy)}). ` +
          "On a laptop, turn on Wi-Fi and device location for a better result, or drag the pin to the exact store.";
      } else {
        successMessage =
          `Address filled from your current location (accurate to ${formatAccuracy(accuracy)}). ` +
          "Drag the pin if the store is somewhere else.";
      }

      void applyMapLocation(latitude, longitude, {
        minZoom: accuracy > LOCATION_ROUGH_ACCURACY_M ? 15 : 18,
        successMessage,
        fallbackMessage:
          "Your location is pinned, but the address could not be found. Please type the address yourself.",
      });
    };

    const handleReading = ({ coords }) => {
      if (finished) return;
      const accuracy = Number.isFinite(coords.accuracy) ? coords.accuracy : Infinity;
      if (best && accuracy >= best.accuracy) return;

      best = { latitude: coords.latitude, longitude: coords.longitude, accuracy };

      // Show progress on the map while waiting for a sharper reading.
      setCoordinates({
        latitude: String(coords.latitude),
        longitude: String(coords.longitude),
      });
      moveMapCamera(
        coords.latitude,
        coords.longitude,
        accuracy > LOCATION_ROUGH_ACCURACY_M ? 14 : 17
      );
      setLocationStatus({
        type: "loading",
        text: `Improving accuracy... (currently ${formatAccuracy(accuracy)})`,
        address: "",
      });

      if (accuracy <= LOCATION_GOOD_ACCURACY_M) finish();
    };

    const errorMessage = (error) => {
      if (error?.code === 1) {
        return "Location access was blocked. Click the lock icon next to the website address, allow Location, then try again. Or pick a point on the map.";
      }
      if (error?.code === 2) {
        return "Your device could not find its location. Turn on location services (Windows: Settings > Privacy & security > Location; phone: Location in quick settings), then try again. Or pick a point on the map.";
      }
      return "Finding your location took too long. Try again, or pick a point on the map.";
    };

    const handleWatchError = (error) => {
      if (finished) return;

      // Already have a reading: use it.
      if (best) {
        finish();
        return;
      }

      if (error?.code === 1) {
        finished = true;
        stopLocationWatch();
        setLocationLoading(false);
        showLocationError(errorMessage(error));
        return;
      }

      // High accuracy failed (common on laptops with no GPS): ask once more
      // for any location the device can give, including a recent one.
      finished = true;
      stopLocationWatch();
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          finished = false;
          best = null;
          handleReading({ coords });
          finish();
        },
        (fallbackError) => {
          setLocationLoading(false);
          showLocationError(errorMessage(fallbackError));
        },
        { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 }
      );
    };

    locationWatchIdRef.current = navigator.geolocation.watchPosition(
      handleReading,
      handleWatchError,
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );

    // Stop waiting after a few seconds and use the best reading so far.
    locationTimerRef.current = window.setTimeout(() => {
      if (finished) return;
      if (best) {
        finish();
      } else {
        handleWatchError({ code: 3 });
      }
    }, LOCATION_MAX_WAIT_MS);
  };

  // Select store image
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Store image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setStoreImage(file);
    setImageUploadError("");
    setImageUploadStatus("idle");
    setMessage("");
  };

  // Upload image using the existing storeApi function.
  const handleStoreImageUpload = async (storeId) => {
    if (!storeId) {
      setImageUploadError("Store ID is missing.");
      setImageUploadStatus("error");
      return false;
    }

    if (!storeImage) {
      setImageUploadError("Please select a store image.");
      setImageUploadStatus("error");
      return false;
    }

    if (imageUploading) return false;

    setImageUploading(true);
    setImageUploadError("");
    setImageUploadStatus("uploading");

    try {
      const result = await uploadStoreImage(storeId, storeImage);

      console.log("Store image upload response:", result);

      setImageUploadStatus("success");
      setImageUploadError("");

      // Clear selected image only after successful upload.
      setStoreImage(null);

      return true;
    } catch (error) {
      console.error("Store image upload error:", error);

      setImageUploadStatus("error");
      setImageUploadError(
        error.message || "Unable to upload store image."
      );

      // Keep the selected image so the user can retry.
      return false;
    } finally {
      setImageUploading(false);
    }
  };

  const hasValidCoordinates = Boolean(
    coordinates.latitude &&
      coordinates.longitude &&
      Number.isFinite(Number(coordinates.latitude)) &&
      Number.isFinite(Number(coordinates.longitude))
  );

  const leafletPosition = useMemo(() => {
    if (hasValidCoordinates) {
      return [Number(coordinates.latitude), Number(coordinates.longitude)];
    }

    return [DEFAULT_CENTER.lat, DEFAULT_CENTER.lng];
  }, [hasValidCoordinates, coordinates.latitude, coordinates.longitude]);

  // Submit store registration
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      submitting ||
      imageUploading ||
      locationLoading ||
      geocoding ||
      loadingOwners
    ) {
      return;
    }

    const validationErrors = validate(form, categories, owners);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      setMessage(
        "Please correct the highlighted fields before submitting."
      );

      document.getElementById(
        Object.keys(validationErrors)[0]
      )?.focus();

      return;
    }

    if (!form.sectionId) {
      setMessage(
        "A category (sectionId) is required. Store creation has been stopped."
      );
      return;
    }

    // Block a mobile number that already belongs to a registered store.
    // Load a fresh list so a number registered moments ago is caught too.
    const phoneToCheck = form.phoneOne.replace(/\D/g, "");

    setSubmitting(true);
    setMessage("");

    try {
      const registered = await loadRegisteredPhones(true);

      if (registered.has(phoneToCheck)) {
        setErrors((previous) => ({
          ...previous,
          phoneOne: DUPLICATE_PHONE_MESSAGE,
        }));
        setMessage(DUPLICATE_PHONE_MESSAGE);
        setSubmitting(false);
        document.getElementById("phoneOne")?.focus();
        return;
      }
    } catch (error) {
      console.error("Registered mobile number check failed:", error);
      setMessage(
        "We could not verify whether this mobile number is already registered. Please check your connection and try again."
      );
      setSubmitting(false);
      return;
    }

    const payload = {
      id: "",
      name: form.storeName.trim(),
      sectionId: Number(form.sectionId),
      cName: form.ownerName.trim(),
      phoneOne: form.phoneOne.replace(/\D/g, ""),
      phoneTwo: "",
      address: form.address.trim(),
      city: form.city.trim(),
      landmark: form.landmark.trim(),
      latitude:
        coordinates.latitude === ""
          ? null
          : Number(coordinates.latitude),
      longitude:
        coordinates.longitude === ""
          ? null
          : Number(coordinates.longitude),
      // Keep the existing backend delivery fields with their default values.
      // Delivery settings are no longer shown in the registration UI.
      radius: Number(form.radius),
      dCharge: Number(form.dCharge),
      free_delivery_min: Number(form.free_delivery_min),
      deliveryTime: form.deliveryTime.trim(),
      gstNumber: form.gstNumber.trim().toUpperCase(),
      fssai: form.fssai.trim(),
      mail: form.email.trim().toLowerCase(),
      franchiseId: Number(form.franchiseId),
      createdBy: Number(form.createdBy) || 0,
      isVeg: form.isVeg,
      storeType: form.storeType,
    };

    setSubmitting(true);
    setMessage("");

    try {
      // Step 1: Create the store.
      const response = await fetch(`${API_BASE_URL}/Store/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "api-access-key": API_ACCESS_KEY,
        },
        body: JSON.stringify(payload),
      });

      const raw = await response.text();
      let result;

      try {
        result = raw ? JSON.parse(raw) : {};
      } catch {
        throw new Error(
          "The server returned a non-JSON response. Check the API URL and backend response."
        );
      }

      if (!response.ok || result?.status === false) {
        throw new Error(
          result?.message ||
            result?.msg ||
            `Store API request failed (${response.status}).`
        );
      }

      // Step 2: Get the newly created store ID.
      const storeId =
        result?.result?.id ??
        result?.data?.id ??
        result?.id;

      if (
        storeId === undefined ||
        storeId === null ||
        storeId === ""
      ) {
        throw new Error(
          result?.message ||
            result?.msg ||
            "The API did not return result.id. Check the Store API response."
        );
      }

      // Step 3: Show the success screen and reset store fields.
      setSuccessStoreId(String(storeId));

      // The number just registered is now taken; reload the list next time.
      registeredPhonesRef.current = null;

      setForm(initialForm);

      setCoordinates({
        latitude: "",
        longitude: "",
      });

      pendingViewportRef.current = null;
      currentZoomRef.current = DEFAULT_ZOOM;
      setCameraState({
        seq: 0,
        lat: DEFAULT_CENTER.lat,
        lng: DEFAULT_CENTER.lng,
        zoom: DEFAULT_ZOOM,
      });
      setCityQuery("");
      setCitySearchQuery("");
      setCityDropdownOpen(false);
      resetCitySession();
      setOwners([]);
      setErrors({});
      setLookupError("");
      setLocationStatus({ type: "idle", text: "", address: "" });
      setAutoFilledFields([]);

      // IMPORTANT:
      // Do not clear storeImage here.
      // It is required by the image upload API below.

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      // Step 4: Upload the selected image using the new store ID.
      if (storeImage) {
        await handleStoreImageUpload(storeId);
      } else {
        setImageUploadStatus("skipped");
      }
    } catch (error) {
      console.error("Store registration API error:", error);

      setMessage(
        error.message ||
          "Unable to register the store. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Retry image upload from the success screen.
  const handleRetryImageUpload = async () => {
    if (!successStoreId || !storeImage || imageUploading) return;

    await handleStoreImageUpload(successStoreId);
  };

  return (
    <>
      <main className="min-h-screen overflow-y-auto bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-3 font-sans text-theme-ink sm:px-4 sm:py-4">
        <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col">
          <button
            type="button"
            onClick={() => navigate("/store-registration")}
            className="mb-2 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
          >
            <ArrowLeft size={18} />
            Back to Store Partner
          </button>

          <div className="flex flex-1 flex-col rounded-2xl border border-theme-border/60 bg-white shadow-xl">
            <header className="shrink-0 bg-theme-primary px-4 py-3 text-white sm:px-6 sm:py-3">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15">
                  <Store size={24} />
                </span>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
                    Join Our Network
                  </p>

                  <h1 className="mt-0.5 text-xl font-extrabold sm:text-2xl">
                    Store Registration
                  </h1>
                </div>
              </div>

              <p className="mt-1 text-xs text-white/85">
                Enter your store details to register directly with the
                EatProtein store system.
              </p>
            </header>

            {successStoreId ? (
              <div className="px-5 py-12 text-center sm:px-8">
                <CheckCircle2
                  size={58}
                  className="mx-auto text-theme-primary"
                />

                <h2 className="mt-4 text-2xl font-extrabold text-theme-ink">
                  Store Registered Successfully!
                </h2>

                <p className="mt-2 text-sm text-theme-ink-muted">
                  Your store registration ID is{" "}
                  <strong>{successStoreId}</strong>.
                </p>

                {/* STORE IMAGE UPLOAD STATUS */}
                <div className="mx-auto mt-7 max-w-lg rounded-2xl border border-theme-border bg-theme-surface-alt p-5 text-left">
                  <h3 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
                    <ImagePlus size={19} />
                    Store Image
                  </h3>

                  {imageUploadStatus === "success" && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0"
                      />
                      <div>
                        <p className="font-bold">
                          Store image uploaded successfully!
                        </p>
                        <p className="mt-1 text-xs">
                          The image has been sent to the store image API.
                        </p>
                      </div>
                    </div>
                  )}

                  {imageUploadStatus === "uploading" && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-blue-50 p-3 text-sm font-semibold text-blue-700">
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                      Uploading store image...
                    </div>
                  )}

                  {imageUploadStatus === "error" && (
                    <div className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                      <p className="font-bold">
                        Image upload failed.
                      </p>
                      <p className="mt-1 text-xs">
                        {imageUploadError}
                      </p>
                    </div>
                  )}

                  {imageUploadStatus === "skipped" && (
                    <p className="mt-3 rounded-xl bg-white p-3 text-sm text-theme-ink-muted">
                      No image was selected during registration. You can
                      upload the store image now.
                    </p>
                  )}

                  {/* Image preview and retry selection */}
                  {imagePreview && (
                    <div className="mt-4 flex items-center gap-3 rounded-xl bg-white p-3">
                      <img
                        src={imagePreview}
                        alt="Selected store"
                        className="h-16 w-20 rounded-lg object-cover"
                      />

                      <div className="min-w-0">
                        <p className="break-all text-xs font-bold text-theme-ink">
                          {storeImage?.name}
                        </p>
                        <p className="mt-1 text-[11px] text-theme-ink-muted">
                          Selected store image
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Allow image selection if no image was selected or upload failed */}
                  {imageUploadStatus !== "success" && (
                    <div className="mt-4">
                      <label
                        htmlFor="successStoreImage"
                        className="mb-2 block text-sm font-bold text-theme-ink"
                      >
                        {storeImage
                          ? "Choose another image (optional)"
                          : "Select Store Image"}
                      </label>

                      <input
                        id="successStoreImage"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        disabled={imageUploading}
                        className="block w-full text-xs text-theme-ink file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-bold file:text-theme-primary-dark"
                      />

                      <p className="mt-1 text-[11px] text-theme-ink-muted">
                        JPG, PNG or WEBP · Maximum 5 MB
                      </p>
                    </div>
                  )}

                  {imageUploadStatus !== "success" && (
                    <button
                      type="button"
                      onClick={handleRetryImageUpload}
                      disabled={!storeImage || imageUploading}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-theme-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {imageUploading ? (
                        <>
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          Uploading Image...
                        </>
                      ) : (
                        <>
                          <Upload size={17} />
                          {imageUploadStatus === "error"
                            ? "Retry Image Upload"
                            : "Upload Store Image"}
                        </>
                      )}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/store-registration")}
                  className="mt-6 rounded-xl bg-theme-accent px-6 py-3 text-sm font-bold text-white"
                >
                  Back to Store Partner
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="p-3 sm:p-4 lg:flex lg:flex-col"
              >
                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.85fr)] lg:gap-4">
                  {/* LEFT SIDE FORM */}
                  <div className="min-w-0 space-y-3 lg:pr-1">
                    {/* STORE AND OWNER INFORMATION */}
                    <section>
                      <h2 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
                        <Store size={19} />
                        Store & Owner Information
                      </h2>

                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        <Field
                          label="Store Name"
                          name="storeName"
                          value={form.storeName}
                          onChange={updateField}
                          error={errors.storeName}
                          placeholder="Your store name"
                          required
                          maxLength={100}
                        />

                        <Field
                          label="Owner Name"
                          name="ownerName"
                          value={form.ownerName}
                          onChange={updateField}
                          error={errors.ownerName}
                          placeholder="Owner's full name"
                          required
                          maxLength={80}
                        />

                        <Field
                          label="Email Address"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={updateField}
                          placeholder="you@example.com"
                          maxLength={254}
                        />

                        <Field
                          label="Phone Number 1 (Owner Login)"
                          name="phoneOne"
                          type="tel"
                          value={form.phoneOne}
                          onChange={updateField}
                          error={errors.phoneOne}
                          placeholder="9876543210"
                          required
                          maxLength={10}
                        />

                        <Field
                          label="GST Number (Optional)"
                          name="gstNumber"
                          value={form.gstNumber}
                          onChange={updateField}
                          error={errors.gstNumber}
                          placeholder="15-character GSTIN"
                          maxLength={15}
                        />

                        <Field
                          label="FSSAI Number (Optional)"
                          name="fssai"
                          value={form.fssai}
                          onChange={updateField}
                          error={errors.fssai}
                          placeholder="14-digit license number"
                          maxLength={14}
                        />

                      </div>
                    </section>

                    {/* CATEGORY AND IMAGE */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {/* STORE CATEGORY */}
                      <section className="min-w-0">
                        <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
                          <div>
                            <h2 className="text-base font-extrabold text-theme-primary-dark">
                              Store Category{" "}
                              <span className="text-red-500">*</span>
                            </h2>

                            <p className="mt-0.5 text-xs text-theme-ink-muted">
                              Choose one category for your store.
                            </p>
                          </div>

                          {loadingLookups && (
                            <span className="text-xs text-theme-ink-muted">
                              Loading categories...
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {categories.map((category) => {
                            const id = getCategoryId(category);
                            const selected =
                              String(form.sectionId) === String(id);

                            return (
                              <button
                                key={id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => selectCategory(id)}
                                className={`rounded-xl border px-3 py-2 text-xs font-bold transition sm:text-sm ${
                                  selected
                                    ? "border-theme-primary bg-theme-primary text-white shadow-sm"
                                    : "border-theme-border bg-white text-theme-ink hover:border-theme-primary hover:bg-theme-surface-alt"
                                }`}
                              >
                                {getCategoryName(category)}

                                {selected && (
                                  <CheckCircle2
                                    size={14}
                                    className="ml-1.5 inline"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {errors.sectionId && (
                          <p className="mt-1.5 text-xs text-red-600">
                            {errors.sectionId}
                          </p>
                        )}

                        {!loadingLookups && categories.length === 0 && (
                          <p className="mt-1.5 text-xs text-red-600">
                            Categories could not be loaded. {lookupError}
                          </p>
                        )}
                      </section>

                      {/* STORE IMAGE */}
                      <section className="min-w-0">
                        <h2 className="mb-2 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
                          <ImagePlus size={18} />
                          Store Image
                        </h2>

                        <div className="flex min-h-[76px] items-center gap-3 rounded-xl border border-dashed border-theme-border bg-theme-surface-alt/70 p-3">
                          {imagePreview ? (
                            <img
                              src={imagePreview}
                              alt="Store preview"
                              className="h-14 w-16 rounded-lg object-cover"
                            />
                          ) : (
                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white text-theme-primary">
                              <ImagePlus size={21} />
                            </span>
                          )}

                          <div className="min-w-0 flex-1">
                            <label
                              htmlFor="storeImage"
                              className="block cursor-pointer text-xs font-bold text-theme-primary-dark"
                            >
                              {storeImage
                                ? storeImage.name
                                : "Upload Store Image (Optional)"}
                            </label>

                            <p className="mt-1 text-[11px] text-theme-ink-muted">
                              JPG, PNG or WEBP · Maximum 5 MB
                            </p>

                            <input
                              id="storeImage"
                              type="file"
                              accept="image/*"
                              onChange={handleImageChange}
                              className="mt-1 block w-full text-xs text-theme-ink file:mr-2 file:rounded-md file:border-0 file:bg-white file:px-2.5 file:py-1.5 file:text-xs file:font-semibold file:text-theme-primary-dark"
                            />
                          </div>

                          {imagePreview && (
                            <button
                              type="button"
                              onClick={() => {
                                setStoreImage(null);
                                setImageUploadError("");
                                setImageUploadStatus("idle");
                              }}
                              aria-label="Remove image"
                              className="rounded-lg p-2 text-theme-ink-muted hover:bg-white"
                            >
                              <X size={16} />
                            </button>
                          )}
                        </div>

                        <p className="mt-1 text-[10px] text-theme-ink-muted">
                          The image will be uploaded after the store is
                          created successfully.
                        </p>
                      </section>
                    </div>

                    {/* STORE ADDRESS */}
                    
<section>
  <h2 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
    <MapPin size={19} />
    Store Address & Location
  </h2>

  {/* CITY AND LANDMARK - TOP */}
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <div className="relative min-w-0">
      <label
        htmlFor="city"
        className="mb-1.5 block text-sm font-bold text-theme-ink"
      >
        City / Town *
      </label>

      <input
        id="city"
        name="city"
        type="text"
        value={form.city}
        onChange={updateField}
        onFocus={() => {
          if (citySearchQuery.trim().length >= 2 || form.city.trim().length >= 2) {
            setCitySearchQuery(form.city);
            setCityDropdownOpen(true);
          }
        }}
        onBlur={() => {
          window.setTimeout(() => setCityDropdownOpen(false), 150);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setCityDropdownOpen(false);
          } else if (
            event.key === "Enter" &&
            cityDropdownOpen &&
            citySuggestions.length > 0
          ) {
            event.preventDefault();
            void handleSelectCitySuggestion(citySuggestions[0]);
          }
        }}
        placeholder="Enter city name (e.g. Visakhapatnam)"
        autoComplete="off"
        required
        className={`${inputClass} ${
          errors.city ? "border-red-400 focus:border-red-500" : ""
        } ${autoFillClass("city")}`}
      />

      {errors.city && (
        <p className="mt-1 text-xs text-red-600">{errors.city}</p>
      )}

      {cityDropdownOpen && citySearchQuery.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-theme-border bg-white shadow-lg">
          {loadingCitySuggestions && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-theme-ink-muted">
              <LoaderCircle size={14} className="animate-spin text-theme-primary" />
              Fetching matching cities...
            </div>
          )}

          {!loadingCitySuggestions && citySuggestionsError && (
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs text-red-600">
              <span>Unable to fetch locations.</span>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={retryCitySuggestions}
                className="font-bold underline"
              >
                Retry
              </button>
            </div>
          )}

          {!loadingCitySuggestions &&
            !citySuggestionsError &&
            citySuggestions.length === 0 && (
              <p className="px-3.5 py-2.5 text-xs text-theme-ink-muted">
                No matching cities found.
              </p>
            )}

          {!loadingCitySuggestions &&
            citySuggestions.map((item) => (
              <button
                key={item.key}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => void handleSelectCitySuggestion(item)}
                className="flex w-full items-start gap-2.5 border-b border-theme-border/40 px-3.5 py-2.5 text-left transition last:border-b-0 hover:bg-theme-surface-alt"
              >
                <MapPin
                  size={15}
                  className="mt-0.5 shrink-0 text-theme-primary"
                />
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-theme-ink">
                    {item.mainText}
                  </span>
                  {item.secondaryText && (
                    <span className="block truncate text-[11px] text-theme-ink-muted">
                      {item.secondaryText}
                    </span>
                  )}
                </span>
              </button>
            ))}
        </div>
      )}
    </div>

    <Field
      label="Landmark"
      name="landmark"
      value={form.landmark}
      onChange={updateField}
      placeholder="Near bus stand"
      highlightClass={autoFillClass("landmark")}
    />

    {/* FRANCHISE OWNER DROPDOWN */}
    <div>
      <label
        htmlFor="franchiseId"
        className="mb-1.5 block text-sm font-bold"
      >
        Franchise Owner *
      </label>

      <select
        id="franchiseId"
        name="franchiseId"
        value={form.franchiseId}
        onChange={updateField}
        disabled={
          loadingOwners ||
          geocoding ||
          !form.city.trim() ||
          owners.length === 0
        }
        className={inputClass}
      >
        <option value="">
          {geocoding
            ? "Finding city coordinates..."
            : loadingOwners
              ? "Loading franchise owners..."
              : !form.city.trim()
                ? "Enter city first"
                : owners.length === 0
                  ? "No franchise owners found"
                  : "Select franchise owner"}
        </option>

        {owners.map((owner) => {
          const id = getFranchiseId(owner);
          const ownerName =
            owner.name ||
            owner.userName ||
            owner.fullName ||
            owner.franchiseName ||
            `Franchise ${id}`;
          // Distance is shown for owners found by the nearest-franchise fallback.
          const distanceLabel = formatKm(owner.distanceKm);
          const cityName = String(owner.city || "").trim();
          const details = [cityName, distanceLabel].filter(Boolean).join(", ");

          return (
            <option key={id} value={id}>
              {distanceLabel ? `${ownerName} (${details})` : ownerName}
            </option>
          );
        })}
      </select>

      {loadingOwners && (
        <p className="mt-1 text-xs text-theme-primary">
          <LoaderCircle
            size={13}
            className="mr-1 inline animate-spin"
          />
          Finding owners for {form.city}...
        </p>
      )}

      {!loadingOwners && owners.length > 0 && (
        <p className="mt-1 text-xs text-green-700">
          {owners.length} franchise owner(s) found.
        </p>
      )}

      {!loadingOwners && owners.length > 0 && ownersNote && (
        <p className="mt-1 text-xs text-amber-700">{ownersNote}</p>
      )}

      {errors.franchiseId && (
        <p className="mt-1 text-xs text-red-600">
          {errors.franchiseId}
        </p>
      )}

      {!loadingOwners && lookupError && (
        <p className="mt-1 text-xs text-red-600">
          {lookupError}
        </p>
      )}
    </div>


  </div>

  {/* COMPLETE ADDRESS - BELOW */}
  <div className="mt-4">
    <label
      htmlFor="address"
      className="mb-1.5 block text-sm font-bold"
    >
      Complete Address *
    </label>

    <textarea
      id="address"
      name="address"
      rows={3}
      maxLength={500}
      value={form.address}
      onChange={updateField}
      placeholder="Enter street, area, building and PIN code"
      className={`${inputClass} resize-y ${
        errors.address ? "border-red-400" : ""
      } ${autoFillClass("address")}`}
    />

    {errors.address && (
      <p className="mt-1 text-xs text-red-600">
        {errors.address}
      </p>
    )}

    <p className="mt-1 text-[11px] text-theme-ink-muted">
      {geocoding
        ? "Finding city coordinates..."
        : locationLoading
          ? "Filling the address from the map..."
          : "Type your city, tap \"Use My Location\", or click the map. The address fills in for you, and you can still edit it."}
    </p>
  </div>
</section>


                  </div>

                  {/* RIGHT SIDE MAP */}
                  <aside className="min-w-0 lg:sticky lg:top-4 lg:self-start">
                                      <div className="flex flex-col overflow-hidden rounded-2xl border border-theme-border bg-white shadow-sm">
                                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme-border px-4 py-3">
                                          <div>
                                            <h2 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
                                              <MapPin size={19} />
                                              Store Location
                                            </h2>
                                            <p className="mt-0.5 text-[11px] text-theme-ink-muted">
                                              Click the map or drag the pin to set the exact spot.
                                            </p>
                                          </div>

                                          <button
                                            type="button"
                                            onClick={useMyLocation}
                                            disabled={locationLoading}
                                            className="inline-flex items-center gap-2 rounded-lg bg-theme-primary px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
                                          >
                                            {locationLoading ? (
                                              <LoaderCircle
                                                size={14}
                                                className="animate-spin"
                                              />
                                            ) : (
                                              <Navigation size={14} />
                                            )}
                  
                                            {locationLoading ? "Finding..." : "Use My Location"}
                                          </button>
                                        </div>
                  
                                        <div className="relative h-[340px] w-full sm:h-[420px] lg:h-[calc(100vh/var(--app-zoom,1)_-_260px)] lg:min-h-[420px] lg:max-h-[640px]">
                                          {/* Floating status over the map */}
                                          {locationStatus.type !== "idle" && (
                                            <div
                                              role="status"
                                              aria-live="polite"
                                              className={`pointer-events-none absolute left-1/2 top-3 z-[500] flex max-w-[90%] -translate-x-1/2 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-lg ${
                                                locationStatus.type === "loading"
                                                  ? "bg-white text-blue-700"
                                                  : locationStatus.type === "success"
                                                    ? "bg-green-600 text-white"
                                                    : "bg-amber-500 text-white"
                                              }`}
                                            >
                                              {locationStatus.type === "loading" ? (
                                                <LoaderCircle size={14} className="shrink-0 animate-spin" />
                                              ) : locationStatus.type === "success" ? (
                                                <CheckCircle2 size={14} className="shrink-0" />
                                              ) : (
                                                <MapPin size={14} className="shrink-0" />
                                              )}
                                              <span className="truncate">
                                                {locationStatus.type === "loading"
                                                  ? locationStatus.text
                                                  : locationStatus.type === "success"
                                                    ? "Address filled"
                                                    : "Address not found"}
                                              </span>
                                            </div>
                                          )}

                                          {!hasValidCoordinates && (
                                            <div className="pointer-events-none absolute bottom-3 left-1/2 z-[500] -translate-x-1/2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-theme-ink shadow-md">
                                              Click the map to drop your store pin
                                            </div>
                                          )}

                                          {useGoogleMaps ? (
                                            <GoogleMap
                                              defaultCenter={DEFAULT_CENTER}
                                              defaultZoom={DEFAULT_ZOOM}
                                              mapId="DEMO_MAP_ID"
                                              gestureHandling="greedy"
                                              clickableIcons={false}
                                              streetViewControl={false}
                                              mapTypeControl={false}
                                              fullscreenControl={true}
                                              draggableCursor="crosshair"
                                              internalUsageAttributionIds={[
                                                "gmp_mcp_codeassist_v1_aistudio",
                                              ]}
                                              onCameraChanged={(ev) => {
                                                if (typeof ev.detail?.zoom === "number") {
                                                  currentZoomRef.current = ev.detail.zoom;
                                                }
                                              }}
                                              onClick={handleMapClick}
                                              className="h-full w-full"
                                              style={{ width: "100%", height: "100%" }}
                                            >
                                              <MapCameraSync
                                                cameraSeq={cameraState.seq}
                                                cameraLat={cameraState.lat}
                                                cameraLng={cameraState.lng}
                                                cameraZoom={cameraState.zoom}
                                                viewportRef={pendingViewportRef}
                                                currentZoomRef={currentZoomRef}
                                              />
                  
                                              {hasValidCoordinates && (
                                                <AdvancedMarker
                                                  position={{
                                                    lat: Number(coordinates.latitude),
                                                    lng: Number(coordinates.longitude),
                                                  }}
                                                  draggable
                                                  onDragEnd={(event) => {
                                                    const lat =
                                                      typeof event.latLng?.lat === "function"
                                                        ? event.latLng.lat()
                                                        : event.latLng?.lat;
                                                    const lng =
                                                      typeof event.latLng?.lng === "function"
                                                        ? event.latLng.lng()
                                                        : event.latLng?.lng;
                                                    if (
                                                      typeof lat === "number" &&
                                                      typeof lng === "number"
                                                    ) {
                                                      void applyMapLocation(lat, lng);
                                                    }
                                                  }}
                                                  title="Selected store location"
                                                >
                                                  <Pin
                                                    background="#006B63"
                                                    borderColor="#004B45"
                                                    glyphColor="#FFFFFF"
                                                  />
                                                </AdvancedMarker>
                                              )}
                                            </GoogleMap>
                                          ) : (
                                            <MapContainer
                                              center={leafletPosition}
                                              zoom={hasValidCoordinates ? 15 : DEFAULT_ZOOM}
                                              scrollWheelZoom
                                              className="z-0 h-full w-full"
                                            >
                                              <TileLayer
                                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                              />
                  
                                              <LeafletRecenterMap
                                                cameraSeq={cameraState.seq}
                                                cameraLat={cameraState.lat}
                                                cameraLng={cameraState.lng}
                                                cameraZoom={cameraState.zoom}
                                              />
                  
                                              <LeafletClickHandler onPick={applyMapLocation} />
                  
                                              {hasValidCoordinates && (
                                                <Marker
                                                  position={leafletPosition}
                                                  icon={markerIcon}
                                                  draggable
                                                  eventHandlers={{
                                                    dragend: (event) => {
                                                      const pos = event.target?.getLatLng?.();
                                                      if (
                                                        typeof pos?.lat === "number" &&
                                                        typeof pos?.lng === "number"
                                                      ) {
                                                        void applyMapLocation(pos.lat, pos.lng);
                                                      }
                                                    },
                                                  }}
                                                />
                                              )}
                                            </MapContainer>
                                          )}
                                        </div>
                  
                                        <div className="border-t border-theme-border bg-theme-surface-alt">
                                          {/* Compact summary row, always visible */}
                                          <button
                                            type="button"
                                            onClick={() => setShowLocationDetails((open) => !open)}
                                            aria-expanded={showLocationDetails}
                                            aria-controls="location-details-panel"
                                            className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-theme-surface"
                                          >
                                            <span
                                              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                                                hasValidCoordinates
                                                  ? "bg-theme-primary text-white"
                                                  : "bg-white text-theme-ink-muted"
                                              }`}
                                            >
                                              {locationLoading ? (
                                                <LoaderCircle size={15} className="animate-spin" />
                                              ) : (
                                                <MapPin size={15} />
                                              )}
                                            </span>

                                            <span className="min-w-0 flex-1">
                                              <span className="block text-xs font-extrabold text-theme-primary-dark">
                                                {hasValidCoordinates
                                                  ? "Location selected"
                                                  : "No location selected yet"}
                                              </span>
                                              <span className="block truncate text-[11px] text-theme-ink-muted">
                                                {locationLoading
                                                  ? "Fetching address..."
                                                  : hasValidCoordinates
                                                    ? form.address || "Address not available"
                                                    : "Use My Location, type your city, or click the map"}
                                              </span>
                                            </span>

                                            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-theme-border bg-white px-2.5 py-1.5 text-[11px] font-bold text-theme-primary-dark">
                                              {showLocationDetails ? "Hide details" : "Show details"}
                                              <ChevronDown
                                                size={14}
                                                className={`transition-transform ${
                                                  showLocationDetails ? "rotate-180" : ""
                                                }`}
                                              />
                                            </span>
                                          </button>

                                          {showLocationDetails && (
                                            <div
                                              id="location-details-panel"
                                              className="space-y-2 border-t border-theme-border/60 px-4 pb-4 pt-3 text-xs text-theme-primary-dark"
                                            >
                                              {locationStatus.type !== "idle" && (
                                                <p
                                                  className={`rounded-lg px-3 py-2 font-semibold ${
                                                    locationStatus.type === "loading"
                                                      ? "bg-blue-50 text-blue-700"
                                                      : locationStatus.type === "success"
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-amber-50 text-amber-800"
                                                  }`}
                                                >
                                                  {locationStatus.text}
                                                </p>
                                              )}

                                              {hasValidCoordinates ? (
                                                <>
                                                  <dl className="divide-y divide-theme-border/60 rounded-lg border border-theme-border bg-white">
                                                    {[
                                                      ["Address", form.address],
                                                      ["City / Town", form.city],
                                                      ["Landmark", form.landmark],
                                                    ].map(([label, value]) => (
                                                      <div key={label} className="flex gap-3 px-3 py-2">
                                                        <dt className="w-20 shrink-0 text-[10px] font-bold uppercase tracking-wide text-theme-ink-muted">
                                                          {label}
                                                        </dt>
                                                        <dd className="min-w-0 flex-1 leading-5 text-theme-ink">
                                                          {value || (
                                                            <span className="text-theme-ink-muted">Not found</span>
                                                          )}
                                                        </dd>
                                                      </div>
                                                    ))}
                                                  </dl>

                                                  <div className="grid grid-cols-2 gap-2">
                                                    <p className="rounded-lg bg-white px-3 py-2">
                                                      <span className="block text-[10px] font-bold uppercase tracking-wide text-theme-ink-muted">
                                                        Latitude
                                                      </span>
                                                      {Number(coordinates.latitude).toFixed(6)}
                                                    </p>
                                                    <p className="rounded-lg bg-white px-3 py-2">
                                                      <span className="block text-[10px] font-bold uppercase tracking-wide text-theme-ink-muted">
                                                        Longitude
                                                      </span>
                                                      {Number(coordinates.longitude).toFixed(6)}
                                                    </p>
                                                  </div>

                                                  <p className="text-[11px] text-theme-ink-muted">
                                                    Not exactly right? Drag the pin or click the exact
                                                    spot on the map. You can also edit the fields on
                                                    the left.
                                                  </p>
                                                </>
                                              ) : (
                                                <p className="leading-5">
                                                  Tap <strong>Use My Location</strong>, type your city,
                                                  or click the map to fill in the address.
                                                </p>
                                              )}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    </aside>
                </div>

                {/* STATUS MESSAGE */}
                {(message || lookupError) && (
                  <div
                    role="alert"
                    className="mt-6 rounded-xl border border-theme-border bg-theme-surface-alt p-3.5 text-sm font-medium text-theme-primary-dark"
                  >
                    {message || lookupError}
                  </div>
                )}

                {/* SELLER AGREEMENTS */}
                <fieldset
                  id="seller-agreements"
                  className="mt-6 scroll-mt-28 space-y-3 rounded-2xl border border-theme-border bg-theme-surface/60 p-4 sm:p-5">
                  <legend className="px-1 text-sm font-bold text-theme-ink">
                    Seller agreements
                  </legend>

                  {SELLER_AGREEMENTS.map((agreement) => (
                    <div key={agreement.name}>
                      <label
                        htmlFor={agreement.name}
                        className="flex cursor-pointer items-start gap-3 text-sm font-medium leading-6 text-theme-ink"
                      >
                        <input
                          id={agreement.name}
                          name={agreement.name}
                          type="checkbox"
                          checked={form[agreement.name]}
                          onChange={toggleAgreement}
                          disabled={submitting}
                          aria-invalid={Boolean(errors[agreement.name])}
                          aria-describedby={
                            errors[agreement.name] ? `${agreement.name}-error` : undefined
                          }
                          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-theme-primary"
                        />
                        <span>
                          {agreement.before}
                          <button
                            type="button"
                            onClick={(event) => {
                              // Open the policy without toggling the checkbox.
                              event.preventDefault();
                              openPolicy(agreement.to);
                            }}
                            className="font-semibold text-theme-primary underline underline-offset-2 hover:text-theme-accent"
                          >
                            {agreement.linkText}
                          </button>
                          {agreement.after ?? "."}
                        </span>
                      </label>
                      {errors[agreement.name] && (
                        <p
                          id={`${agreement.name}-error`}
                          className="ml-7 mt-1 text-xs leading-5 text-red-600"
                        >
                          {errors[agreement.name]}
                        </p>
                      )}
                    </div>
                  ))}
                </fieldset>

                {/* BOTTOM INFORMATION + BUTTONS */}
                <div className="mt-3 flex flex-col gap-3 border-t border-theme-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-left text-xs leading-5 text-theme-ink-muted sm:max-w-[55%]">
                    Phone Number 1 becomes the store owner's login
                    username and password when the backend creates the
                    store account.
                  </p>

                  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={() => navigate("/store-registration")}
                      disabled={submitting}
                      className="rounded-xl border border-theme-border px-6 py-2.5 text-sm font-bold text-theme-ink-muted transition hover:bg-theme-surface"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={
                        submitting ||
                        imageUploading ||
                        locationLoading ||
                        geocoding ||
                        loadingLookups ||
                        loadingOwners ||
                        categories.length === 0 ||
                        owners.length === 0
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-7 py-3 text-sm font-bold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          Registering Store...
                        </>
                      ) : (
                        <>
                          <Send size={17} />
                          Register Store
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </>
  );
}