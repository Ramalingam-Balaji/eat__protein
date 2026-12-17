import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { lazy, Suspense, useState } from "react";
import Home from "./pages/Home";
import WebsiteLoader from "./components/WebsiteLoader";

// Other pages are downloaded only when they are opened, so the first load of
// the site stays small (the registration form also pulls in the map libraries).
const Franchise = lazy(() => import("./pages/Franchise"));
const FoodStores = lazy(() => import("./pages/FoodStores"));
const CategoryStores = lazy(() => import("./pages/CategoryStores"));
const Contact = lazy(() => import("./pages/Contact"));
const Store = lazy(() => import("./pages/Store"));
const StoreRegistrationForm = lazy(() => import("./pages/StoreRegistrationForm"));
const StoreDetails = lazy(() => import("./pages/StoreDetails"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const FoodSafety = lazy(() => import("./pages/FoodSafety"));
const SellerTerms = lazy(() => import("./pages/SellerTerms"));
const Shipping = lazy(() => import("./pages/Shipping"));
const Refund = lazy(() => import("./pages/Refund"));
const Grievance = lazy(() => import("./pages/Grievance"));
const SellerPrivacy = lazy(() => import("./pages/SellerPrivacy"));
const SellerMarketingConsent = lazy(() => import("./pages/SellerMarketingConsent"));

function PageFallback() {
  return (
    <div className="flex min-h-[calc(60vh/var(--app-zoom,1))] items-center justify-center" aria-busy="true">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-theme-primary/20 border-t-theme-primary" />
    </div>
  );
}

// Policy pages are opened directly from the mobile app, so they skip the logo
// animation and show the page straight away.
const POLICY_PATHS = [
  "/terms",
  "/privacy",
  "/food-safety",
  "/seller-terms",
  "/shipping",
  "/refund",
  "/grievance",
  "/seller-privacy",
  "/seller-marketing-consent",
];

// Removes stray characters a copied or mistyped link can carry at the end,
// e.g. "/shipping'" or "/shipping%22/" -> "/shipping".
function cleanPath(pathname) {
  let cleaned = pathname;
  let previous;
  do {
    previous = cleaned;
    cleaned = cleaned
      .replace(/(?:%27|%22|%60|['"`\s]|%20)+$/i, "")
      .replace(/\/+$/, "");
  } while (cleaned !== previous);
  return (cleaned || "/").toLowerCase();
}

const isPolicyPath = (pathname) => POLICY_PATHS.includes(cleanPath(pathname));

// Unknown address: fix a link with stray characters, otherwise say the page
// was not found instead of showing an empty page.
function UnknownRoute() {
  const location = useLocation();
  const cleaned = cleanPath(location.pathname);

  if (cleaned !== location.pathname) {
    return (
      <Navigate
        to={{ pathname: cleaned, search: location.search, hash: location.hash }}
        replace
      />
    );
  }

  return (
    <div className="flex min-h-[calc(60vh/var(--app-zoom,1))] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-bold text-theme-ink">Page not found</h1>
      <p className="mt-2 text-theme-ink/70">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-theme-accent px-5 py-2.5 font-semibold text-white"
      >
        Go to Home
      </Link>
    </div>
  );
}

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
//import ScrollToTop from "./components/ScrollToTop";
import WhatsAppSupport from "./components/WhatsAppSupport";

  export default function AppRoutes() {
  // Show the logo animation only when the site is not opened on a policy page.
  const [isLoading, setIsLoading] = useState(
    () => !isPolicyPath(window.location.pathname)
  );

  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col bg-white">
      {/* Website Loader */}
      {isLoading && (
        <WebsiteLoader onComplete={() => setIsLoading(false)} />
      )}
      <ScrollManager />
      

      <Navbar />

      <main className="w-full min-w-0 flex-1">
        <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/food-stores" element={<FoodStores />} />
          <Route path="/food-stores/:category" element={<CategoryStores />} />

          <Route
            path="/food-stores/:categorySlug/:storeName"
            element={<StoreDetails />}
          />

          <Route path="/store-registration" element={<Store />} />
          <Route path="/store-registration/form" element={<StoreRegistrationForm />} />
          <Route path="/franchise" element={<Franchise />} />
          <Route path="/contact" element={<Contact />} />

          {/* Legal pages */}
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/food-safety" element={<FoodSafety />} />
          <Route path="/seller-terms" element={<SellerTerms />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/refund" element={<Refund />} />
          <Route path="/grievance" element={<Grievance />} />
          <Route path="/seller-privacy" element={<SellerPrivacy />} />
          <Route path="/seller-marketing-consent" element={<SellerMarketingConsent />} />

          <Route path="*" element={<UnknownRoute />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
     <WhatsAppSupport isLoading={isLoading} />
    </div>
  );
}
