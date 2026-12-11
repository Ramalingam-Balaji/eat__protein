import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Franchise from "./pages/Franchise";
import FoodStores from "./pages/FoodStores";
import CategoryStores from "./pages/CategoryStores";
import Contact from "./pages/Contact";
import Store from "./pages/Store";
import StoreRegistrationForm from "./pages/StoreRegistrationForm";
import StoreDetails from "./pages/StoreDetails";
import WebsiteLoader from "./components/WebsiteLoader";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
//import ScrollToTop from "./components/ScrollToTop";
import WhatsAppSupport from "./components/WhatsAppSupport";

  export default function AppRoutes() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col bg-white">
      {/* Website Loader */}
      {isLoading && (
        <WebsiteLoader onComplete={() => setIsLoading(false)} />
      )}
      <ScrollManager />
      

      <Navbar />

      <main className="w-full min-w-0 flex-1">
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
          <Route path="/shipping" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
     <WhatsAppSupport isLoading={isLoading} />
    </div>
  );
}
