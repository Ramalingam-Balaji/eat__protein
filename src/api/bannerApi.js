import { API_BASE_URL, apiRequest } from "./apiConfig";

// Banners managed in the admin panel (GET /Banner/list). The list also holds
// CATEGORY and LOCATION banners; the website hero shows the HOME ones only.
const HOME_TYPE = "HOME";
const ACTIVE_STATUS = "ACTIVE";

// image_path is relative ("api/writable/uploads/images/banner/2_3.jpg").
const toImageUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE_URL}/${String(path).replace(/^\/+/, "")}`;
};

const isDeleted = (deletedAt) =>
  Boolean(deletedAt) && !String(deletedAt).startsWith("0000");

/**
 * Active HOME banners in the shape the hero uses:
 * { id, image, alt, headline, link }
 * headline comes from the banner's description (empty when not filled in).
 */
export async function getHomeBanners() {
  const response = await apiRequest("/Banner/list");
  const list = Array.isArray(response?.result) ? response.result : [];

  return list
    .filter(
      (banner) =>
        String(banner?.type).toUpperCase() === HOME_TYPE &&
        String(banner?.status).toUpperCase() === ACTIVE_STATUS &&
        !isDeleted(banner?.deleted_at) &&
        banner?.image_path
    )
    .map((banner) => ({
      id: String(banner.id),
      image: toImageUrl(banner.image_path),
      alt: String(banner.name ?? "").trim() || "EatProtein banner",
      headline: String(banner.description ?? "").trim(),
      link: String(banner.web_url ?? "").trim(),
    }));
}
