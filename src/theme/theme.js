/**
 * EatProtein Centralized Website Theme Configuration
 * --------------------------------------------------
 * Edit this file to change the color theme, brand logo, or favicon
 * for the entire website in one place.
 *
 * All Tailwind `theme-*` / `protein-*` utility classes and global CSS
 * variables automatically sync with the values defined here via `applyTheme()`.
 */

export const ACTIVE_THEME = {
  name: "EatProtein Deep Teal, Orange & Warm Cream",

  brand: {
    name: "EatProtein",
    tagline: "You are what you eat",
    logo: "/assets/aistudio/icon1_4cdb8f33.png",
    favicon: "/assets/aistudio/icon1_4cdb8f33.png",
  },

  colors: {
    // Primary Brand — Deep Teal Green
    primary: "#006B63",
    primaryHover: "#00564F",
    primaryDark: "#004B45",
    primaryDeep: "#003530",
    primaryBright: "#008A80",

    // Primary CTA & Protein Emphasis — Protein Orange
    accent: "#FF6A00",
    accentHover: "#E85F00",
    accentGold: "#FF8C2B",
    accentSoft: "#FFF1E5",
    accentBorder: "#FFD3B0",

    // Success / Nutrition Intelligence — Fresh Lime Green
    sparkle: "#7CC242",
    sparkleSoft: "#F1F9E8",
    sparkleBorder: "#CDE8B2",

    // Surfaces & Borders (Warm Cream & White)
    background: "#FFFFFF",
    surface: "#FFF7E6",
    surfaceAlt: "#EEF7F6",
    surfaceWarm: "#FFF7E6",
    border: "#E6DEC8",
    borderStrong: "#7BB5AE",

    // Typography — Deep Charcoal
    text: "#1F373A",
    textMuted: "#4B6366",

    // Footer & Dark Overlays
    footerBg: "#004640",
    footerText: "#E6F4F2",

    // Selection & Scrollbar
    selectionBg: "#D2EFEA",
    selectionText: "#1F373A",
    scrollbarThumb: "#70A8A3",
    scrollbarTrack: "#FFF7E6",
  },
};

function hexToRgbTriplet(hex) {
  if (typeof hex !== "string") return "0 0 0";
  const cleaned = hex.replace("#", "").trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;

  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return "0 0 0";

  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r} ${g} ${b}`;
}

const CSS_VAR_MAP = {
  primary: "--theme-primary",
  primaryHover: "--theme-primary-hover",
  primaryDark: "--theme-primary-dark",
  primaryDeep: "--theme-primary-deep",
  primaryBright: "--theme-primary-bright",
  accent: "--theme-accent",
  accentHover: "--theme-accent-hover",
  accentGold: "--theme-accent-gold",
  accentSoft: "--theme-accent-soft",
  accentBorder: "--theme-accent-border",
  sparkle: "--theme-sparkle",
  sparkleSoft: "--theme-sparkle-soft",
  sparkleBorder: "--theme-sparkle-border",
  background: "--theme-background",
  surface: "--theme-surface",
  surfaceAlt: "--theme-surface-alt",
  surfaceWarm: "--theme-surface-warm",
  border: "--theme-border",
  borderStrong: "--theme-border-strong",
  text: "--theme-text",
  textMuted: "--theme-text-muted",
  footerBg: "--theme-footer-bg",
  footerText: "--theme-footer-text",
  selectionBg: "--theme-selection-bg",
  selectionText: "--theme-selection-text",
  scrollbarThumb: "--theme-scrollbar-thumb",
  scrollbarTrack: "--theme-scrollbar-track",
};

const EP_CSS_VAR_MAP = {
  primary: "--ep-teal",
  accent: "--ep-orange",
  sparkle: "--ep-lime",
  surface: "--ep-cream",
  background: "--ep-white",
  text: "--ep-text",
};

/**
 * Applies the theme tokens to :root CSS custom properties and updates
 * browser metadata (theme-color, favicon, apple-touch-icon).
 */
export function applyTheme(theme = ACTIVE_THEME) {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const { colors = {}, brand = {} } = theme;

  Object.entries(CSS_VAR_MAP).forEach(([key, cssVar]) => {
    const hex = colors[key];
    if (!hex) return;
    root.style.setProperty(cssVar, hexToRgbTriplet(hex));
    root.style.setProperty(`${cssVar}-hex`, hex);
  });

  Object.entries(EP_CSS_VAR_MAP).forEach(([key, epVar]) => {
    const hex = colors[key];
    if (hex) {
      root.style.setProperty(epVar, hex);
    }
  });

  if (colors.primary) {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", colors.primary);
    }
  }

  if (brand.favicon) {
    const iconLink = document.querySelector('link[rel="icon"]');
    if (iconLink) {
      iconLink.setAttribute("href", brand.favicon);
    }
    const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (appleIcon) {
      appleIcon.setAttribute("href", brand.favicon);
    }
  }
}

export default ACTIVE_THEME;
