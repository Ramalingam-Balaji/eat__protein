
// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import emailjs from "@emailjs/browser";
// import {
//   ArrowLeft,
//   Store,
//   User,
//   Mail,
//   Phone,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   FileText,
//   MessageSquare,
// } from "lucide-react";
// import { getFranchiseOwners } from "../api/franchiseOwnerApi";

// const CATEGORIES = [
//   "Veg",
//   "Non Veg",
//   "Restaurants",
//   "Eggs",
//   "Dairy Foods",
//   "Fruits & Vegetables",
//   "Bakery & Sweets",
//   "Home Foods",
//   "Diet",
// ];

// const initialForm = {
//   storeName: "",
//   ownerName: "",
//   email: "",
//   phone: "",
//   categories: [],
//   address: "",
//   city: "",
//   state: "",
//   pincode: "",
//   radius: "3",
//   franchiseOwner: "",
//   gst: "",
//   fssai: "",
//   comments: "",
// };

// const validate = (form) => {
//   const errors = {};

//   if (form.storeName.trim().length < 2)
//     errors.storeName = "Enter a valid store name.";

//   if (form.ownerName.trim().length < 2)
//     errors.ownerName = "Enter the owner's name.";

//   if (
//     !/^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(
//       form.email.trim()
//     )
//   )
//     errors.email = "Enter a valid email address.";

//   const phone = form.phone.replace(/\D/g, "");
//   if (
//     !(
//       /^[6-9]\d{9}$/.test(phone) ||
//       /^91[6-9]\d{9}$/.test(phone)
//     )
//   )
//     errors.phone = "Enter a valid Indian mobile number.";

//   if (!form.categories.length)
//     errors.categories = "Select a store category.";

//   if (form.address.trim().length < 8)
//     errors.address = "Enter your complete store address.";

//   if (form.city.trim().length < 2)
//     errors.city = "Enter your city.";

//   if (form.state.trim().length < 2)
//     errors.state = "Enter your state.";

//   if (!/^[1-9]\d{5}$/.test(form.pincode))
//     errors.pincode = "Enter a valid 6-digit PIN code.";

//   if (
//     !Number.isFinite(Number(form.radius)) ||
//     Number(form.radius) < 1 ||
//     Number(form.radius) > 50
//   )
//     errors.radius = "Service radius must be between 1 and 50 km.";

//   if (!form.franchiseOwner)
//     errors.franchiseOwner = "Select a franchise owner.";

//   if (
//     form.gst &&
//     !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(
//       form.gst.trim().toUpperCase()
//     )
//   )
//     errors.gst = "Enter a valid GSTIN.";

//   if (form.fssai && !/^\d{14}$/.test(form.fssai.trim()))
//     errors.fssai = "Enter a valid 14-digit FSSAI number.";

//   if (form.comments.length > 2000)
//     errors.comments = "Comments cannot exceed 2000 characters.";

//   return errors;
// };

// const inputClass =
//   "w-full min-w-0 rounded-xl border border-theme-border bg-white px-4 py-3 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt";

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
// }) {
//   return (
//     <div className="min-w-0">
//       <label
//         htmlFor={name}
//         className="mb-2 block text-sm font-bold text-theme-ink"
//       >
//         {label}{required && " *"}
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
//         className={`${inputClass} ${
//           error ? "border-red-400 focus:border-red-500" : ""
//         }`}
//       />

//       {error && (
//         <p className="mt-1.5 text-xs text-red-600">{error}</p>
//       )}
//     </div>
//   );
// }

// export default function StoreRegistrationForm() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});
//   const [owners, setOwners] = useState([]);
//   const [loadingOwners, setLoadingOwners] = useState(true);
//   const [location, setLocation] = useState("");
//   const [locationLoading, setLocationLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [success, setSuccess] = useState(false);

//   useEffect(() => {
//     let active = true;

//     const loadOwners = async () => {
//       try {
//         const result = await getFranchiseOwners();
//         if (active) setOwners(result);
//       } catch {
//         if (active) setMessage("Unable to load franchise owners.");
//       } finally {
//         if (active) setLoadingOwners(false);
//       }
//     };

//     loadOwners();

//     return () => {
//       active = false;
//     };
//   }, []);

//   const mapQuery = useMemo(
//     () =>
//       encodeURIComponent(
//         location ||
//         form.address ||
//         form.city ||
//         "India"
//       ),
//     [location, form.address, form.city]
//   );

//   const updateField = (event) => {
//     const { name, value } = event.target;
//     const nextValue =
//       name === "email"
//         ? value.toLowerCase()
//         : name === "gst"
//           ? value.toUpperCase()
//           : value;

//     setForm((previous) => ({
//       ...previous,
//       [name]: nextValue,
//     }));

//     setErrors((previous) => ({
//       ...previous,
//       [name]: "",
//     }));

//     setMessage("");
//   };

//   const toggleCategory = (category) => {
//     setForm((previous) => ({
//       ...previous,
//       categories:
//         previous.categories[0] === category ? [] : [category],
//     }));

//     setErrors((previous) => ({
//       ...previous,
//       categories: "",
//     }));
//   };

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage("Location is not supported by your browser.");
//       return;
//     }

//     setLocationLoading(true);
//     setMessage("");

//     navigator.geolocation.getCurrentPosition(
//       async ({ coords }) => {
//         const coordinates =
//           `${coords.latitude}, ${coords.longitude}`;

//         setLocation(coordinates);

//         try {
//           const response = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1`
//           );

//           if (!response.ok) throw new Error("Location lookup failed");

//           const result = await response.json();
//           const a = result.address || {};

//           setForm((previous) => ({
//             ...previous,
//             address: result.display_name || previous.address,
//             city:
//               a.city || a.town || a.village ||
//               a.municipality || a.suburb || previous.city,
//             state: a.state || previous.state,
//             pincode: a.postcode || previous.pincode,
//           }));

//           setMessage("Location found. Please verify your address.");
//         } catch {
//           setMessage(
//             "Coordinates captured. Please enter your address manually."
//           );
//         } finally {
//           setLocationLoading(false);
//         }
//       },
//       (error) => {
//         setLocationLoading(false);
//         setMessage(
//           error.code === 1
//             ? "Location permission denied. Enter your address manually."
//             : "Unable to detect your location. Please try again."
//         );
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 12000,
//         maximumAge: 60000,
//       }
//     );
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (submitting || locationLoading) return;

//     const validationErrors = validate(form);
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length) {
//       setMessage("Please correct the highlighted fields.");
//       document.getElementById(
//         Object.keys(validationErrors)[0]
//       )?.focus();
//       return;
//     }

//     const serviceId = import.meta.env.VITE_EMAILJS_STORE_SERVICE_ID;
//     const templateId = import.meta.env.VITE_EMAILJS_STORE_TEMPLATE_ID;
//     const publicKey = import.meta.env.VITE_EMAILJS_STORE_PUBLIC_KEY;

//     if (!serviceId || !templateId || !publicKey) {
//       setMessage("Email service configuration is missing.");
//       return;
//     }

//     setSubmitting(true);
//     setMessage("");

//     try {
//       const templateParams = {
//         store_name: form.storeName.trim(),
//         owner_name: form.ownerName.trim(),
//         email: form.email.trim(),
//         phone: form.phone.trim(),
//         store_category: form.categories[0],
//         address: form.address.trim(),
//         city: form.city.trim(),
//         state: form.state.trim(),
//         pincode: form.pincode.trim(),
//         service_radius: `${form.radius} km`,
//         franchise_owner: form.franchiseOwner,
//         gst_number: form.gst.trim() || "Not provided",
//         fssai_number: form.fssai.trim() || "Not provided",
//         location_coordinates: location || "Not provided",
//         comments: form.comments.trim() || "No additional comments",
//         message: "New EatProtein store partnership application",
//       };

//       await emailjs.send(
//         serviceId,
//         templateId,
//         templateParams,
//         publicKey
//       );

//       setSuccess(true);
//       setForm(initialForm);
//       setLocation("");
//       setErrors({});
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } catch (error) {
//       console.error("Store registration error:", error);
//       setMessage(
//         "Unable to submit your application. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-7 font-sans text-theme-ink sm:px-6 sm:py-12">
//       <div className="mx-auto max-w-5xl">

//         <button
//           type="button"
//           onClick={() => navigate("/store-registration")}
//           className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
//         >
//           <ArrowLeft size={18} />
//           Back to Store Partner
//         </button>

//         <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">

//           <div className="bg-theme-primary px-5 py-7 text-white sm:px-8 sm:py-9">
//             <div className="flex items-center gap-3">
//               <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15">
//                 <Store size={27} />
//               </span>
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-widest text-white/80">
//                   Join Our Network
//                 </p>
//                 <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
//                   Store Registration
//                 </h1>
//               </div>
//             </div>

//             <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">
//               Complete your store details to become an EatProtein
//               partner and reach more customers.
//             </p>
//           </div>

//           {success ? (
//             <div className="px-5 py-16 text-center sm:px-8">
//               <CheckCircle2
//                 size={60}
//                 className="mx-auto text-theme-primary"
//               />
//               <h2 className="mt-5 text-2xl font-extrabold text-theme-ink">
//                 Application Submitted!
//               </h2>
//               <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-theme-ink-muted">
//                 Thank you for registering with EatProtein.
//                 Our team will contact you soon.
//               </p>
//               <button
//                 type="button"
//                 onClick={() => navigate("/store-registration")}
//                 className="mt-7 rounded-xl bg-theme-accent px-6 py-3 font-bold text-white transition hover:bg-theme-accent-hover"
//               >
//                 Back to Store Partner
//               </button>
//             </div>
//           ) : (
//             <form
//               noValidate
//               onSubmit={handleSubmit}
//               className="space-y-8 p-5 sm:p-8 lg:p-10"
//             >

//               {/* STORE INFORMATION */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <Store size={20} />
//                   Store Information
//                 </h2>

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field
//                     label="Store Name"
//                     name="storeName"
//                     value={form.storeName}
//                     onChange={updateField}
//                     error={errors.storeName}
//                     placeholder="Your store name"
//                     required
//                     maxLength={100}
//                   />
//                   <Field
//                     label="Owner Name"
//                     name="ownerName"
//                     value={form.ownerName}
//                     onChange={updateField}
//                     error={errors.ownerName}
//                     placeholder="Your full name"
//                     required
//                     maxLength={80}
//                   />
//                   <Field
//                     label="Email Address"
//                     name="email"
//                     type="email"
//                     value={form.email}
//                     onChange={updateField}
//                     error={errors.email}
//                     placeholder="you@example.com"
//                     required
//                     maxLength={254}
//                   />
//                   <Field
//                     label="Phone Number"
//                     name="phone"
//                     type="tel"
//                     value={form.phone}
//                     onChange={updateField}
//                     error={errors.phone}
//                     placeholder="9876543210"
//                     required
//                     maxLength={16}
//                   />
//                 </div>
//               </section>

//               {/* CATEGORY */}
//               <section>
//                 <h3 className="text-sm font-bold text-theme-ink">
//                   Store Category *
//                 </h3>
//                 <p className="mt-1 text-xs text-theme-ink-muted">
//                   Select one category for your store.
//                 </p>

//                 <div className="mt-3 flex flex-wrap gap-2">
//                   {CATEGORIES.map((category) => {
//                     const selected =
//                       form.categories[0] === category;

//                     return (
//                       <button
//                         key={category}
//                         type="button"
//                         onClick={() => toggleCategory(category)}
//                         aria-pressed={selected}
//                         className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
//                           selected
//                             ? "border-theme-primary bg-theme-primary text-white"
//                             : "border-theme-border bg-white text-theme-ink hover:bg-theme-surface-alt"
//                         }`}
//                       >
//                         {category}
//                         {selected && (
//                           <CheckCircle2
//                             size={15}
//                             className="ml-2 inline"
//                           />
//                         )}
//                       </button>
//                     );
//                   })}
//                 </div>
//                 {errors.categories && (
//                   <p className="mt-2 text-xs text-red-600">
//                     {errors.categories}
//                   </p>
//                 )}
//               </section>

//               {/* ADDRESS */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <MapPin size={20} />
//                   Store Address
//                 </h2>

//                 <div>
//                   <label htmlFor="address" className="mb-2 block text-sm font-bold">
//                     Complete Address *
//                   </label>
//                   <textarea
//                     id="address"
//                     name="address"
//                     rows={3}
//                     maxLength={500}
//                     value={form.address}
//                     onChange={updateField}
//                     placeholder="Enter your complete store address"
//                     className={inputClass}
//                   />
//                   {errors.address && (
//                     <p className="mt-1.5 text-xs text-red-600">
//                       {errors.address}
//                     </p>
//                   )}
//                 </div>

//                 <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
//                   <Field label="City" name="city" value={form.city} onChange={updateField} error={errors.city} placeholder="City" required />
//                   <Field label="State" name="state" value={form.state} onChange={updateField} error={errors.state} placeholder="State" required />
//                   <Field label="Pincode" name="pincode" value={form.pincode} onChange={updateField} error={errors.pincode} placeholder="6-digit PIN" required maxLength={6} />
//                 </div>
//               </section>

//               {/* SERVICE AND DOCUMENTS */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <FileText size={20} />
//                   Service & Business Details
//                 </h2>

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field
//                     label="Service Radius (km)"
//                     name="radius"
//                     type="number"
//                     value={form.radius}
//                     onChange={updateField}
//                     error={errors.radius}
//                     placeholder="3"
//                     required
//                   />

//                   <div>
//                     <label htmlFor="franchiseOwner" className="mb-2 block text-sm font-bold">
//                       Franchise Owner *
//                     </label>
//                     <select
//                       id="franchiseOwner"
//                       name="franchiseOwner"
//                       value={form.franchiseOwner}
//                       onChange={updateField}
//                       disabled={loadingOwners}
//                       className={inputClass}
//                       required
//                     >
//                       <option value="">
//                         {loadingOwners ? "Loading owners..." : "Select owner"}
//                       </option>
//                       {owners.map((owner) => (
//                         <option key={owner.id} value={owner.name}>
//                           {owner.name} {owner.city ? `(${owner.city})` : ""}
//                         </option>
//                       ))}
//                     </select>
//                     {errors.franchiseOwner && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.franchiseOwner}
//                       </p>
//                     )}
//                     {!loadingOwners && owners.length === 0 && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         No franchise owners available. Please contact support.
//                       </p>
//                     )}
//                   </div>

//                   <Field
//                     label="GST Number (Optional)"
//                     name="gst"
//                     value={form.gst}
//                     onChange={updateField}
//                     error={errors.gst}
//                     placeholder="15-character GSTIN"
//                     maxLength={15}
//                   />

//                   <Field
//                     label="FSSAI Number (Optional)"
//                     name="fssai"
//                     value={form.fssai}
//                     onChange={updateField}
//                     error={errors.fssai}
//                     placeholder="14-digit license number"
//                     maxLength={14}
//                   />
//                 </div>
//               </section>

//               {/* LOCATION MAP */}
//               <section className="rounded-2xl border border-theme-border bg-theme-surface-alt p-4 sm:p-6">
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <h2 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                     <MapPin size={20} />
//                     Your Location
//                   </h2>

//                   <button
//                     type="button"
//                     onClick={useMyLocation}
//                     disabled={locationLoading}
//                     className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark hover:bg-theme-surface disabled:opacity-60"
//                   >
//                     {locationLoading ? (
//                       <LoaderCircle size={15} className="animate-spin" />
//                     ) : (
//                       <Navigation size={15} />
//                     )}
//                     {locationLoading ? "Finding..." : "Use My Location"}
//                   </button>
//                 </div>

//                 <p className="mt-2 text-sm leading-6 text-theme-ink-muted">
//                   Use your current location or enter the address manually.
//                 </p>

//                 <div className="mt-4 h-[240px] overflow-hidden rounded-xl border border-theme-border bg-white sm:h-[320px]">
//                   <iframe
//                     key={mapQuery}
//                     title="Store location map"
//                     src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
//                     className="h-full w-full border-0"
//                     loading="lazy"
//                   />
//                 </div>

//                 <p className="mt-3 break-words text-xs leading-5 text-theme-primary-dark">
//                   {location
//                     ? `Coordinates: ${location}`
//                     : "Map preview is for reference. Your location has not been independently verified."}
//                 </p>
//               </section>

//               {/* COMMENTS */}
//               <section>
//                 <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <MessageSquare size={20} />
//                   Additional Comments
//                 </h2>

//                 <label htmlFor="comments" className="mb-2 block text-sm font-bold">
//                   Comments / Special Requirements (Optional)
//                 </label>

//                 <textarea
//                   id="comments"
//                   name="comments"
//                   rows={4}
//                   maxLength={2000}
//                   value={form.comments}
//                   onChange={updateField}
//                   placeholder="Tell us about your store, products, requirements or any questions..."
//                   className={inputClass}
//                 />

//                 <div className="mt-1 flex justify-between text-xs text-theme-ink-muted">
//                   {errors.comments && (
//                     <span className="text-red-600">{errors.comments}</span>
//                   )}
//                   <span className="ml-auto">
//                     {form.comments.length}/2000
//                   </span>
//                 </div>
//               </section>

//               {/* STATUS */}
//               {message && (
//                 <div
//                   role="alert"
//                   className="rounded-xl border border-theme-border bg-theme-surface-alt p-4 text-sm font-medium text-theme-primary-dark"
//                 >
//                   {message}
//                 </div>
//               )}

//               {/* ACTIONS */}
//               <div className="flex flex-col-reverse gap-3 border-t border-theme-border pt-6 sm:flex-row sm:justify-end">
//                 <button
//                   type="button"
//                   onClick={() => navigate("/store-registration")}
//                   disabled={submitting}
//                   className="rounded-xl border border-theme-border px-6 py-3 text-sm font-bold text-theme-ink-muted transition hover:bg-theme-surface"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={submitting || locationLoading || loadingOwners || owners.length === 0}
//                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {submitting ? (
//                     <>
//                       <LoaderCircle size={18} className="animate-spin" />
//                       Sending Application...
//                     </>
//                   ) : (
//                     <>
//                       <Send size={18} />
//                       Submit Application
//                     </>
//                   )}
//                 </button>
//               </div>

//               <p className="text-center text-xs leading-5 text-theme-ink-muted">
//                 By submitting this form, you agree to be contacted by
//                 the EatProtein team regarding your store partnership.
//               </p>
//             </form>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }


// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Store,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   FileText,
//   MessageSquare,
// } from "lucide-react";
// import { getFranchiseOwners } from "../api/franchiseOwnerApi";

// // Set VITE_API_BASE_URL in your .env file to the API host, without /Store/update.
// const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

// const initialForm = {
//   storeName: "",
//   ownerName: "",
//   email: "",
//   phoneOne: "",
//   phoneTwo: "",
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
//   comments: "",
//   isVeg: "YES",
//   storeType: "NEAR_BY",
// };

// const inputClass =
//   "w-full min-w-0 rounded-xl border border-theme-border bg-white px-4 py-3 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt disabled:cursor-not-allowed disabled:bg-gray-100";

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
//       <label htmlFor={name} className="mb-2 block text-sm font-bold text-theme-ink">
//         {label}{required && " *"}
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
//         className={`${inputClass} ${error ? "border-red-400 focus:border-red-500" : ""}`}
//       />
//       {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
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

// function getCategoryId(category) {
//   return category?.id ?? category?.sectionId ?? category?.categoryId ?? category?.ID;
// }

// function getCategoryName(category) {
//   return category?.name ?? category?.sectionName ?? category?.categoryName ?? category?.title ?? "";
// }

// function getFranchiseId(owner) {
//   return owner?.id ?? owner?.franchiseId ?? owner?.franchise_id;
// }

// function validate(form, categories, owners) {
//   const errors = {};
//   const phoneOne = form.phoneOne.replace(/\D/g, "");
//   const phoneTwo = form.phoneTwo.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2) errors.storeName = "Enter a valid store name.";
//   if (form.ownerName.trim().length < 2) errors.ownerName = "Enter the owner's name.";
//   if (!/^[6-9]\d{9}$/.test(phoneOne)) errors.phoneOne = "Enter a valid 10-digit Indian mobile number.";
//   if (phoneTwo && !/^[6-9]\d{9}$/.test(phoneTwo)) errors.phoneTwo = "Enter a valid 10-digit Indian mobile number.";
//   if (!form.sectionId || !categories.some((item) => String(getCategoryId(item)) === String(form.sectionId))) {
//     errors.sectionId = "Select a valid store category loaded from the category API.";
//   }
//   if (form.address.trim().length < 5) errors.address = "Enter the complete store address.";
//   if (form.city.trim().length < 2) errors.city = "Enter the store city.";
//   if (!Number.isFinite(Number(form.radius)) || Number(form.radius) <= 0) errors.radius = "Enter a valid delivery radius.";
//   if (!Number.isFinite(Number(form.dCharge)) || Number(form.dCharge) < 0) errors.dCharge = "Enter a valid delivery charge.";
//   if (!Number.isFinite(Number(form.free_delivery_min)) || Number(form.free_delivery_min) < 0) errors.free_delivery_min = "Enter a valid free-delivery minimum.";
//   if (!form.deliveryTime.trim()) errors.deliveryTime = "Enter the estimated delivery time.";
//   if (!form.franchiseId || !owners.some((owner) => String(getFranchiseId(owner)) === String(form.franchiseId))) {
//     errors.franchiseId = "Select a valid franchise.";
//   }
//   if (!/^\d+$/.test(String(form.createdBy).trim())) errors.createdBy = "Enter the assigned employee ID.";
//   if (form.gstNumber && !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(form.gstNumber.trim().toUpperCase())) {
//     errors.gstNumber = "Enter a valid 15-character GSTIN.";
//   }
//   if (form.fssai && !/^\d{14}$/.test(form.fssai.trim())) errors.fssai = "Enter a valid 14-digit FSSAI number.";
//   if (form.comments.length > 2000) errors.comments = "Comments cannot exceed 2000 characters.";
//   return errors;
// }

// export default function StoreRegistrationForm() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});
//   const [categories, setCategories] = useState([]);
//   const [owners, setOwners] = useState([]);
//   const [loadingLookups, setLoadingLookups] = useState(true);
//   const [lookupError, setLookupError] = useState("");
//   const [coordinates, setCoordinates] = useState({ latitude: "", longitude: "" });
//   const [locationLoading, setLocationLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [successStoreId, setSuccessStoreId] = useState("");

//   useEffect(() => {
//     let active = true;
//     const loadLookups = async () => {
//       setLoadingLookups(true);
//       setLookupError("");
//       try {
//         if (!API_BASE_URL) throw new Error("VITE_API_BASE_URL is not configured in your .env file.");
//         const [categoryResponse, franchiseResponse] = await Promise.all([
//           fetch(`${API_BASE_URL}/Category/list`, { headers: { Accept: "application/json" } }),
//           getFranchiseOwners(
//   coordinates.latitude,
//   coordinates.longitude
// ),
//         ]);
//         if (!categoryResponse.ok) throw new Error(`Category lookup failed (${categoryResponse.status}).`);
//         const categoryJson = await categoryResponse.json();
//         const categoryList = getListFromResponse(categoryJson);
//         const franchiseList = getListFromResponse(franchiseResponse);
//         if (!categoryList.length) throw new Error("The category API returned no categories or an unrecognised response shape.");
//         if (!franchiseList.length) throw new Error("No franchise records were returned by getFranchiseOwners().");
//         if (active) {
//           setCategories(categoryList);
//           setOwners(franchiseList);
//         }
//       } catch (error) {
//         if (active) setLookupError(error.message || "Unable to load registration lookups.");
//       } finally {
//         if (active) setLoadingLookups(false);
//       }
//     };
//     loadLookups();
//     return () => { active = false; };
//   }, []);

//   const mapQuery = useMemo(() => {
//     const query = coordinates.latitude && coordinates.longitude
//       ? `${coordinates.latitude},${coordinates.longitude}`
//       : `${form.address} ${form.city}`.trim() || "India";
//     return encodeURIComponent(query);
//   }, [coordinates, form.address, form.city]);

//   const updateField = (event) => {
//     const { name, value } = event.target;
//     const nextValue = name === "email" ? value.toLowerCase() : name === "gstNumber" ? value.toUpperCase() : value;
//     setForm((previous) => ({ ...previous, [name]: nextValue }));
//     setErrors((previous) => ({ ...previous, [name]: "" }));
//     setMessage("");
//   };

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage("Location is not supported by your browser.");
//       return;
//     }
//     setLocationLoading(true);
//     setMessage("");
//     navigator.geolocation.getCurrentPosition(
//       async ({ coords }) => {
//         setCoordinates({ latitude: String(coords.latitude), longitude: String(coords.longitude) });
//         try {
//           const response = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1`
//           );
//           if (response.ok) {
//             const result = await response.json();
//             const a = result.address || {};
//             setForm((previous) => ({
//               ...previous,
//               address: result.display_name || previous.address,
//               city: a.city || a.town || a.village || a.municipality || a.suburb || previous.city,
//               landmark: a.neighbourhood || a.suburb || a.road || previous.landmark,
//             }));
//           }
//           setMessage("Location captured. Please verify the address and map pin.");
//         } catch {
//           setMessage("Coordinates captured. Please enter the address manually.");
//         } finally {
//           setLocationLoading(false);
//         }
//       },
//       (error) => {
//         setLocationLoading(false);
//         setMessage(error.code === 1 ? "Location permission denied. Enter the address manually." : "Unable to detect your location. Please try again.");
//       },
//       { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
//     );
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (submitting || locationLoading) return;
//     const validationErrors = validate(form, categories, owners);
//     setErrors(validationErrors);
//     if (Object.keys(validationErrors).length) {
//       setMessage("Please correct the highlighted fields before submitting.");
//       document.getElementById(Object.keys(validationErrors)[0])?.focus();
//       return;
//     }

//     // sectionId is deliberately checked again: the backend may report success even when it is missing.
//     if (!form.sectionId) {
//       setMessage("A category (sectionId) is required. Store creation has been stopped.");
//       return;
//     }

//     const payload = {
//       id: "", // Empty string creates a new store. Supply an existing store ID to update.
//       name: form.storeName.trim(),
//       sectionId: Number(form.sectionId),
//       cName: form.ownerName.trim(),
//       phoneOne: form.phoneOne.replace(/\D/g, ""),
//       phoneTwo: form.phoneTwo.replace(/\D/g, ""),
//       address: form.address.trim(),
//       city: form.city.trim(),
//       landmark: form.landmark.trim(),
//       latitude: coordinates.latitude === "" ? null : Number(coordinates.latitude),
//       longitude: coordinates.longitude === "" ? null : Number(coordinates.longitude),
//       radius: Number(form.radius),
//       dCharge: Number(form.dCharge),
//       free_delivery_min: Number(form.free_delivery_min),
//       deliveryTime: form.deliveryTime.trim(),
//       gstNumber: form.gstNumber.trim().toUpperCase(),
//       fssai: form.fssai.trim(),
//       mail: form.email.trim().toLowerCase(),
//       franchiseId: Number(form.franchiseId),
//       createdBy: Number(form.createdBy),
//       isVeg: form.isVeg,
//       storeType: form.storeType,
//     };

//     setSubmitting(true);
//     setMessage("");
//     try {
//       const response = await fetch(`${API_BASE_URL}/Store/update`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Accept: "application/json" },
//         body: JSON.stringify(payload),
//       });
//       const responseText = await response.text();
//       let result;
//       try { result = responseText ? JSON.parse(responseText) : {}; }
//       catch { throw new Error("The server returned a non-JSON response. Check the API URL and backend response."); }

//       if (!response.ok) {
//         throw new Error(result?.message || result?.msg || `Store API request failed (${response.status}).`);
//       }
//       const storeId = result?.result?.id ?? result?.data?.id ?? result?.id;
//       if (storeId === undefined || storeId === null || storeId === "") {
//         throw new Error(result?.message || result?.msg || "The API did not return result.id. The store has not been confirmed as saved. Check sectionId and the API response.");
//       }

//       setSuccessStoreId(String(storeId));
//       setForm(initialForm);
//       setCoordinates({ latitude: "", longitude: "" });
//       setErrors({});
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } catch (error) {
//       console.error("Store registration API error:", error);
//       setMessage(error.message || "Unable to register the store. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-7 font-sans text-theme-ink sm:px-6 sm:py-12">
//       <div className="mx-auto max-w-5xl">
//         <button type="button" onClick={() => navigate("/store-registration")} className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt">
//           <ArrowLeft size={18} /> Back to Store Partner
//         </button>

//         <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">
//           <div className="bg-theme-primary px-5 py-7 text-white sm:px-8 sm:py-9">
//             <div className="flex items-center gap-3">
//               <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15"><Store size={27} /></span>
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-widest text-white/80">Join Our Network</p>
//                 <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Store Registration</h1>
//               </div>
//             </div>
//             <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">Enter your store details to register directly with the EatProtein store system.</p>
//           </div>

//           {successStoreId ? (
//             <div className="px-5 py-16 text-center sm:px-8">
//               <CheckCircle2 size={60} className="mx-auto text-theme-primary" />
//               <h2 className="mt-5 text-2xl font-extrabold text-theme-ink">Store Registered Successfully!</h2>
//               <p className="mt-3 text-sm text-theme-ink-muted">Your store ID is <strong>{successStoreId}</strong>.</p>
//               <p className="mt-2 text-sm text-theme-ink-muted">The owner's login username and password are the phone number entered as Phone Number 1.</p>
//               <button type="button" onClick={() => navigate("/store-registration")} className="mt-7 rounded-xl bg-theme-accent px-6 py-3 font-bold text-white transition hover:bg-theme-accent-hover">Back to Store Partner</button>
//             </div>
//           ) : (
//             <form noValidate onSubmit={handleSubmit} className="space-y-8 p-5 sm:p-8 lg:p-10">
//               {lookupError && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{lookupError}<p className="mt-1">Check the API base URL, category response format, and franchise lookup function.</p></div>}

//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><Store size={20} /> Store & Owner Information</h2>
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field label="Store Name" name="storeName" value={form.storeName} onChange={updateField} error={errors.storeName} placeholder="Your store name" required maxLength={100} />
//                   <Field label="Owner Name" name="ownerName" value={form.ownerName} onChange={updateField} error={errors.ownerName} placeholder="Owner's full name" required maxLength={80} />
//                   <Field label="Email Address" name="email" type="email" value={form.email} onChange={updateField} error={errors.email} placeholder="you@example.com" maxLength={254} />
//                   <Field label="Phone Number 1 (Owner Login)" name="phoneOne" type="tel" value={form.phoneOne} onChange={updateField} error={errors.phoneOne} placeholder="9876543210" required maxLength={10} />
//                   <Field label="Phone Number 2 (Optional)" name="phoneTwo" type="tel" value={form.phoneTwo} onChange={updateField} error={errors.phoneTwo} placeholder="Alternate mobile number" maxLength={10} />
//                   <div>
//                     <label htmlFor="sectionId" className="mb-2 block text-sm font-bold">Store Category *</label>
//                     <select id="sectionId" name="sectionId" value={form.sectionId} onChange={updateField} disabled={loadingLookups || categories.length === 0} className={inputClass}>
//                       <option value="">{loadingLookups ? "Loading categories..." : "Select category"}</option>
//                       {categories.map((category) => <option key={getCategoryId(category)} value={getCategoryId(category)}>{getCategoryName(category)}</option>)}
//                     </select>
//                     {errors.sectionId && <p className="mt-1.5 text-xs text-red-600">{errors.sectionId}</p>}
//                   </div>
//                 </div>
//               </section>

//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><MapPin size={20} /> Store Address & Location</h2>
//                 <div className="grid gap-5">
//                   <div>
//                     <label htmlFor="address" className="mb-2 block text-sm font-bold">Complete Address *</label>
//                     <textarea id="address" name="address" rows={3} maxLength={500} value={form.address} onChange={updateField} placeholder="Street, area and town" className={`${inputClass} ${errors.address ? "border-red-400" : ""}`} />
//                     {errors.address && <p className="mt-1.5 text-xs text-red-600">{errors.address}</p>}
//                   </div>
//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <Field label="City / Town" name="city" value={form.city} onChange={updateField} error={errors.city} placeholder="City or town" required />
//                     <Field label="Landmark" name="landmark" value={form.landmark} onChange={updateField} placeholder="Near bus stand" />
//                   </div>
//                 </div>
//                 <div className="mt-5 rounded-2xl border border-theme-border bg-theme-surface-alt p-4 sm:p-6">
//                   <div className="flex flex-wrap items-center justify-between gap-3">
//                     <h3 className="flex items-center gap-2 font-extrabold text-theme-primary-dark"><Navigation size={19} /> Store GPS Coordinates</h3>
//                     <button type="button" onClick={useMyLocation} disabled={locationLoading} className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark hover:bg-theme-surface disabled:opacity-60">
//                       {locationLoading ? <LoaderCircle size={15} className="animate-spin" /> : <Navigation size={15} />}{locationLoading ? "Finding..." : "Use My Location"}
//                     </button>
//                   </div>
//                   <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                     <div>
//                       <label htmlFor="latitude" className="mb-2 block text-sm font-bold text-theme-ink">Latitude</label>
//                       <input id="latitude" type="number" step="any" value={coordinates.latitude} onChange={(event) => setCoordinates((previous) => ({ ...previous, latitude: event.target.value }))} placeholder="e.g. 14.5260881" className={inputClass} />
//                     </div>
//                     <div>
//                       <label htmlFor="longitude" className="mb-2 block text-sm font-bold text-theme-ink">Longitude</label>
//                       <input id="longitude" type="number" step="any" value={coordinates.longitude} onChange={(event) => setCoordinates((previous) => ({ ...previous, longitude: event.target.value }))} placeholder="e.g. 79.9010784" className={inputClass} />
//                     </div>
//                   </div>
//                   <div className="mt-4 h-[230px] overflow-hidden rounded-xl border border-theme-border bg-white sm:h-[300px]">
//                     <iframe key={mapQuery} title="Store location map" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} className="h-full w-full border-0" loading="lazy" />
//                   </div>
//                   <p className="mt-3 text-xs leading-5 text-theme-primary-dark">{coordinates.latitude ? `Coordinates captured: ${coordinates.latitude}, ${coordinates.longitude}` : "GPS coordinates are optional in the supplied API example. Use the location button to capture them."}</p>
//                 </div>
//               </section>

//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><FileText size={20} /> Delivery & Business Details</h2>
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field label="Delivery Radius (km)" name="radius" type="number" min="0.1" step="0.1" value={form.radius} onChange={updateField} error={errors.radius} required />
//                   <Field label="Delivery Charge (₹)" name="dCharge" type="number" min="0" step="1" value={form.dCharge} onChange={updateField} error={errors.dCharge} required />
//                   <Field label="Free Delivery Minimum (₹)" name="free_delivery_min" type="number" min="0" step="1" value={form.free_delivery_min} onChange={updateField} error={errors.free_delivery_min} required />
//                   <Field label="Estimated Delivery Time" name="deliveryTime" value={form.deliveryTime} onChange={updateField} error={errors.deliveryTime} placeholder="20 - 30 mins" required />
//                   <div>
//                     <label htmlFor="franchiseId" className="mb-2 block text-sm font-bold">Franchise *</label>
//                     <select id="franchiseId" name="franchiseId" value={form.franchiseId} onChange={updateField} disabled={loadingLookups || owners.length === 0} className={inputClass}>
//                       <option value="">{loadingLookups ? "Loading franchises..." : "Select franchise"}</option>
//                       {owners.map((owner) => <option key={getFranchiseId(owner)} value={getFranchiseId(owner)}>{owner.name || owner.franchiseName || `Franchise ${getFranchiseId(owner)}`}{owner.city ? ` (${owner.city})` : ""}</option>)}
//                     </select>
//                     {errors.franchiseId && <p className="mt-1.5 text-xs text-red-600">{errors.franchiseId}</p>}
//                   </div>
//                   <Field label="Assigned Employee ID (createdBy)" name="createdBy" type="number" min="1" value={form.createdBy} onChange={updateField} error={errors.createdBy} placeholder="Employee ID from lookup" required />
//                   <Field label="GST Number (Optional)" name="gstNumber" value={form.gstNumber} onChange={updateField} error={errors.gstNumber} placeholder="15-character GSTIN" maxLength={15} />
//                   <Field label="FSSAI Number (Optional)" name="fssai" value={form.fssai} onChange={updateField} error={errors.fssai} placeholder="14-digit license number" maxLength={14} />
//                   <div>
//                     <label htmlFor="isVeg" className="mb-2 block text-sm font-bold">Store Food Type</label>
//                     <select id="isVeg" name="isVeg" value={form.isVeg} onChange={updateField} className={inputClass}><option value="YES">Vegetarian (YES)</option><option value="NO">Non-Vegetarian (NO)</option></select>
//                   </div>
//                   <div>
//                     <label htmlFor="storeType" className="mb-2 block text-sm font-bold">Store Type</label>
//                     <select id="storeType" name="storeType" value={form.storeType} onChange={updateField} className={inputClass}><option value="NEAR_BY">Nearby (NEAR_BY)</option></select>
//                   </div>
//                 </div>
//               </section>

//               <section>
//                 <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><MessageSquare size={20} /> Additional Comments</h2>
//                 <label htmlFor="comments" className="mb-2 block text-sm font-bold">Comments / Special Requirements (Optional)</label>
//                 <textarea id="comments" name="comments" rows={4} maxLength={2000} value={form.comments} onChange={updateField} placeholder="Tell us about your store or any special requirements..." className={inputClass} />
//                 <div className="mt-1 flex justify-between text-xs text-theme-ink-muted"><span>{errors.comments && <span className="text-red-600">{errors.comments}</span>}</span><span>{form.comments.length}/2000</span></div>
//                 <p className="mt-2 text-xs text-theme-ink-muted">Comments are kept in this form only; the supplied Store/update API has no comments field.</p>
//               </section>

//               {message && <div role="alert" className="rounded-xl border border-theme-border bg-theme-surface-alt p-4 text-sm font-medium text-theme-primary-dark">{message}</div>}
//               <div className="flex flex-col-reverse gap-3 border-t border-theme-border pt-6 sm:flex-row sm:justify-end">
//                 <button type="button" onClick={() => navigate("/store-registration")} disabled={submitting} className="rounded-xl border border-theme-border px-6 py-3 text-sm font-bold text-theme-ink-muted transition hover:bg-theme-surface">Cancel</button>
//                 <button type="submit" disabled={submitting || locationLoading || loadingLookups || categories.length === 0 || owners.length === 0} className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-60">
//                   {submitting ? <><LoaderCircle size={18} className="animate-spin" /> Registering Store...</> : <><Send size={18} /> Register Store</>}
//                 </button>
//               </div>
//               <p className="text-center text-xs leading-5 text-theme-ink-muted">Phone Number 1 becomes the store owner's login username and password when the backend creates the store account.</p>
//             </form>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }




// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Store,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   FileText,
//   MessageSquare,
// } from "lucide-react";
// import { getFranchiseOwners } from "../api/franchiseOwnerApi";

// // Set VITE_API_BASE_URL in your .env file to the API host, without /Store/update.
// const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
// // Vite exposes VITE_ variables in the browser bundle. Use this only if your backend
// // provider explicitly permits a client-side key; a backend proxy is safer for production.
// const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";

// const initialForm = {
//   storeName: "",
//   ownerName: "",
//   email: "",
//   phoneOne: "",
//   phoneTwo: "",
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
//   comments: "",
//   isVeg: "YES",
//   storeType: "NEAR_BY",
// };

// const inputClass =
//   "w-full min-w-0 rounded-xl border border-theme-border bg-white px-4 py-3 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt disabled:cursor-not-allowed disabled:bg-gray-100";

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
//       <label htmlFor={name} className="mb-2 block text-sm font-bold text-theme-ink">
//         {label}{required && " *"}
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
//         className={`${inputClass} ${error ? "border-red-400 focus:border-red-500" : ""}`}
//       />
//       {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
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

// function getCategoryId(category) {
//   return category?.id ?? category?.sectionId ?? category?.categoryId ?? category?.ID;
// }

// function getCategoryName(category) {
//   return category?.name ?? category?.sectionName ?? category?.categoryName ?? category?.title ?? "";
// }

// function getFranchiseId(owner) {
//   return owner?.id ?? owner?.franchiseId ?? owner?.franchise_id;
// }

// function validate(form, categories, owners) {
//   const errors = {};
//   const phoneOne = form.phoneOne.replace(/\D/g, "");
//   const phoneTwo = form.phoneTwo.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2) errors.storeName = "Enter a valid store name.";
//   if (form.ownerName.trim().length < 2) errors.ownerName = "Enter the owner's name.";
//   if (!/^[6-9]\d{9}$/.test(phoneOne)) errors.phoneOne = "Enter a valid 10-digit Indian mobile number.";
//   if (phoneTwo && !/^[6-9]\d{9}$/.test(phoneTwo)) errors.phoneTwo = "Enter a valid 10-digit Indian mobile number.";
//   if (!form.sectionId || !categories.some((item) => String(getCategoryId(item)) === String(form.sectionId))) {
//     errors.sectionId = "Select a valid store category loaded from the category API.";
//   }
//   if (form.address.trim().length < 5) errors.address = "Enter the complete store address.";
//   if (form.city.trim().length < 2) errors.city = "Enter the store city.";
//   if (!Number.isFinite(Number(form.radius)) || Number(form.radius) <= 0) errors.radius = "Enter a valid delivery radius.";
//   if (!Number.isFinite(Number(form.dCharge)) || Number(form.dCharge) < 0) errors.dCharge = "Enter a valid delivery charge.";
//   if (!Number.isFinite(Number(form.free_delivery_min)) || Number(form.free_delivery_min) < 0) errors.free_delivery_min = "Enter a valid free-delivery minimum.";
//   if (!form.deliveryTime.trim()) errors.deliveryTime = "Enter the estimated delivery time.";
//   if (!form.franchiseId || !owners.some((owner) => String(getFranchiseId(owner)) === String(form.franchiseId))) {
//     errors.franchiseId = "Select a valid franchise.";
//   }
//   if (!/^\d+$/.test(String(form.createdBy).trim())) errors.createdBy = "Enter the assigned employee ID.";
//   if (form.gstNumber && !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(form.gstNumber.trim().toUpperCase())) {
//     errors.gstNumber = "Enter a valid 15-character GSTIN.";
//   }
//   if (form.fssai && !/^\d{14}$/.test(form.fssai.trim())) errors.fssai = "Enter a valid 14-digit FSSAI number.";
//   if (form.comments.length > 2000) errors.comments = "Comments cannot exceed 2000 characters.";
//   return errors;
// }

// export default function StoreRegistrationForm() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});
//   const [categories, setCategories] = useState([]);
//   const [owners, setOwners] = useState([]);
//   const [loadingLookups, setLoadingLookups] = useState(true);
//   const [loadingOwners, setLoadingOwners] = useState(false);
//   const [lookupError, setLookupError] = useState("");
//   const [coordinates, setCoordinates] = useState({ latitude: "", longitude: "" });
//   const [locationLoading, setLocationLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [successStoreId, setSuccessStoreId] = useState("");

//   // Load categories independently so a franchise lookup problem cannot block this dropdown.
//   useEffect(() => {
//     let active = true;

//     const loadCategories = async () => {
//       setLoadingLookups(true);
//       setLookupError("");

//       try {
//         if (!API_BASE_URL) {
//           throw new Error("VITE_API_BASE_URL is not configured in your .env file.");
//         }
//         if (!API_ACCESS_KEY) {
//           throw new Error("VITE_API_ACCESS_KEY is missing. Add the API key to your local .env file.");
//         }

//         const response = await fetch(`${API_BASE_URL}/Category/list`, {
//           method: "GET",
//           headers: {
//             Accept: "application/json",
//             "api-access-key": API_ACCESS_KEY,
//           },
//         });

//         const responseText = await response.text();
//         let result;
//         try {
//           result = responseText ? JSON.parse(responseText) : {};
//         } catch {
//           throw new Error("Category API returned a non-JSON response.");
//         }

//         if (!response.ok || result?.status === false) {
//           throw new Error(
//             result?.message || `Category lookup failed (${response.status}).`
//           );
//         }

//         const categoryList = getListFromResponse(result);
//         if (!categoryList.length) {
//           throw new Error("The Category API returned no categories.");
//         }

//         if (active) setCategories(categoryList);
//       } catch (error) {
//         if (active) setLookupError(error.message || "Unable to load categories.");
//       } finally {
//         if (active) setLoadingLookups(false);
//       }
//     };

//     loadCategories();
//     return () => {
//       active = false;
//     };
//   }, []);

//   // The nearby-franchise endpoint needs GPS coordinates, so call it only after
//   // the user captures or enters both coordinates.
//   useEffect(() => {
//     if (!coordinates.latitude || !coordinates.longitude) return;

//     let active = true;
//     const loadOwners = async () => {
//       setLoadingOwners(true);
//       setLookupError("");
//       try {
//         const result = await getFranchiseOwners(
//           coordinates.latitude,
//           coordinates.longitude
//         );
//         const ownerList = getListFromResponse(result);
//         if (!ownerList.length) {
//           throw new Error("No nearby franchise owners were returned for this location.");
//         }
//         if (active) setOwners(ownerList);
//       } catch (error) {
//         if (active) {
//           setOwners([]);
//           setLookupError(error.message || "Unable to load nearby franchise owners.");
//         }
//       } finally {
//         if (active) setLoadingOwners(false);
//       }
//     };

//     loadOwners();
//     return () => {
//       active = false;
//     };
//   }, [coordinates.latitude, coordinates.longitude]);

//   const mapQuery = useMemo(() => {
//     const query = coordinates.latitude && coordinates.longitude
//       ? `${coordinates.latitude},${coordinates.longitude}`
//       : `${form.address} ${form.city}`.trim() || "India";
//     return encodeURIComponent(query);
//   }, [coordinates, form.address, form.city]);

//   const updateField = (event) => {
//     const { name, value } = event.target;
//     const nextValue = name === "email" ? value.toLowerCase() : name === "gstNumber" ? value.toUpperCase() : value;
//     setForm((previous) => ({ ...previous, [name]: nextValue }));
//     setErrors((previous) => ({ ...previous, [name]: "" }));
//     setMessage("");
//   };

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage("Location is not supported by your browser.");
//       return;
//     }
//     setLocationLoading(true);
//     setMessage("");
//     navigator.geolocation.getCurrentPosition(
//       async ({ coords }) => {
//         setCoordinates({ latitude: String(coords.latitude), longitude: String(coords.longitude) });
//         try {
//           const response = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1`
//           );
//           if (response.ok) {
//             const result = await response.json();
//             const a = result.address || {};
//             setForm((previous) => ({
//               ...previous,
//               address: result.display_name || previous.address,
//               city: a.city || a.town || a.village || a.municipality || a.suburb || previous.city,
//               landmark: a.neighbourhood || a.suburb || a.road || previous.landmark,
//             }));
//           }
//           setMessage("Location captured. Please verify the address and map pin.");
//         } catch {
//           setMessage("Coordinates captured. Please enter the address manually.");
//         } finally {
//           setLocationLoading(false);
//         }
//       },
//       (error) => {
//         setLocationLoading(false);
//         setMessage(error.code === 1 ? "Location permission denied. Enter the address manually." : "Unable to detect your location. Please try again.");
//       },
//       { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
//     );
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (submitting || locationLoading) return;
//     const validationErrors = validate(form, categories, owners);
//     setErrors(validationErrors);
//     if (Object.keys(validationErrors).length) {
//       setMessage("Please correct the highlighted fields before submitting.");
//       document.getElementById(Object.keys(validationErrors)[0])?.focus();
//       return;
//     }

//     // sectionId is deliberately checked again: the backend may report success even when it is missing.
//     if (!form.sectionId) {
//       setMessage("A category (sectionId) is required. Store creation has been stopped.");
//       return;
//     }

//     const payload = {
//       id: "", // Empty string creates a new store. Supply an existing store ID to update.
//       name: form.storeName.trim(),
//       sectionId: Number(form.sectionId),
//       cName: form.ownerName.trim(),
//       phoneOne: form.phoneOne.replace(/\D/g, ""),
//       phoneTwo: form.phoneTwo.replace(/\D/g, ""),
//       address: form.address.trim(),
//       city: form.city.trim(),
//       landmark: form.landmark.trim(),
//       latitude: coordinates.latitude === "" ? null : Number(coordinates.latitude),
//       longitude: coordinates.longitude === "" ? null : Number(coordinates.longitude),
//       radius: Number(form.radius),
//       dCharge: Number(form.dCharge),
//       free_delivery_min: Number(form.free_delivery_min),
//       deliveryTime: form.deliveryTime.trim(),
//       gstNumber: form.gstNumber.trim().toUpperCase(),
//       fssai: form.fssai.trim(),
//       mail: form.email.trim().toLowerCase(),
//       franchiseId: Number(form.franchiseId),
//       createdBy: Number(form.createdBy),
//       isVeg: form.isVeg,
//       storeType: form.storeType,
//     };

//     setSubmitting(true);
//     setMessage("");
//     try {
//       const response = await fetch(`${API_BASE_URL}/Store/update`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//           "api-access-key": API_ACCESS_KEY,
//         },
//         body: JSON.stringify(payload),
//       });
//       const responseText = await response.text();
//       let result;
//       try { result = responseText ? JSON.parse(responseText) : {}; }
//       catch { throw new Error("The server returned a non-JSON response. Check the API URL and backend response."); }

//       if (!response.ok) {
//         throw new Error(result?.message || result?.msg || `Store API request failed (${response.status}).`);
//       }
//       const storeId = result?.result?.id ?? result?.data?.id ?? result?.id;
//       if (storeId === undefined || storeId === null || storeId === "") {
//         throw new Error(result?.message || result?.msg || "The API did not return result.id. The store has not been confirmed as saved. Check sectionId and the API response.");
//       }

//       setSuccessStoreId(String(storeId));
//       setForm(initialForm);
//       setCoordinates({ latitude: "", longitude: "" });
//       setErrors({});
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } catch (error) {
//       console.error("Store registration API error:", error);
//       setMessage(error.message || "Unable to register the store. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-7 font-sans text-theme-ink sm:px-6 sm:py-12">
//       <div className="mx-auto max-w-5xl">
//         <button type="button" onClick={() => navigate("/store-registration")} className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt">
//           <ArrowLeft size={18} /> Back to Store Partner
//         </button>

//         <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">
//           <div className="bg-theme-primary px-5 py-7 text-white sm:px-8 sm:py-9">
//             <div className="flex items-center gap-3">
//               <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15"><Store size={27} /></span>
//               <div>
//                 <p className="text-xs font-bold uppercase tracking-widest text-white/80">Join Our Network</p>
//                 <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Store Registration</h1>
//               </div>
//             </div>
//             <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">Enter your store details to register directly with the EatProtein store system.</p>
//           </div>

//           {successStoreId ? (
//             <div className="px-5 py-16 text-center sm:px-8">
//               <CheckCircle2 size={60} className="mx-auto text-theme-primary" />
//               <h2 className="mt-5 text-2xl font-extrabold text-theme-ink">Store Registered Successfully!</h2>
//               <p className="mt-3 text-sm text-theme-ink-muted">Your store ID is <strong>{successStoreId}</strong>.</p>
//               <p className="mt-2 text-sm text-theme-ink-muted">The owner's login username and password are the phone number entered as Phone Number 1.</p>
//               <button type="button" onClick={() => navigate("/store-registration")} className="mt-7 rounded-xl bg-theme-accent px-6 py-3 font-bold text-white transition hover:bg-theme-accent-hover">Back to Store Partner</button>
//             </div>
//           ) : (
//             <form noValidate onSubmit={handleSubmit} className="space-y-8 p-5 sm:p-8 lg:p-10">
//               {lookupError && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{lookupError}<p className="mt-1">Check the API base URL, category response format, and franchise lookup function.</p></div>}

//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><Store size={20} /> Store & Owner Information</h2>
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field label="Store Name" name="storeName" value={form.storeName} onChange={updateField} error={errors.storeName} placeholder="Your store name" required maxLength={100} />
//                   <Field label="Owner Name" name="ownerName" value={form.ownerName} onChange={updateField} error={errors.ownerName} placeholder="Owner's full name" required maxLength={80} />
//                   <Field label="Email Address" name="email" type="email" value={form.email} onChange={updateField} error={errors.email} placeholder="you@example.com" maxLength={254} />
//                   <Field label="Phone Number 1 (Owner Login)" name="phoneOne" type="tel" value={form.phoneOne} onChange={updateField} error={errors.phoneOne} placeholder="9876543210" required maxLength={10} />
//                   <Field label="Phone Number 2 (Optional)" name="phoneTwo" type="tel" value={form.phoneTwo} onChange={updateField} error={errors.phoneTwo} placeholder="Alternate mobile number" maxLength={10} />
//                   <div>
//                     <label htmlFor="sectionId" className="mb-2 block text-sm font-bold">Store Category *</label>
//                     <select id="sectionId" name="sectionId" value={form.sectionId} onChange={updateField} disabled={loadingLookups || categories.length === 0} className={inputClass}>
//                       <option value="">{loadingLookups ? "Loading categories..." : "Select category"}</option>
//                       {categories.map((category) => <option key={getCategoryId(category)} value={getCategoryId(category)}>{getCategoryName(category)}</option>)}
//                     </select>
//                     {errors.sectionId && <p className="mt-1.5 text-xs text-red-600">{errors.sectionId}</p>}
//                   </div>
//                 </div>
//               </section>

//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><MapPin size={20} /> Store Address & Location</h2>
//                 <div className="grid gap-5">
//                   <div>
//                     <label htmlFor="address" className="mb-2 block text-sm font-bold">Complete Address *</label>
//                     <textarea id="address" name="address" rows={3} maxLength={500} value={form.address} onChange={updateField} placeholder="Street, area and town" className={`${inputClass} ${errors.address ? "border-red-400" : ""}`} />
//                     {errors.address && <p className="mt-1.5 text-xs text-red-600">{errors.address}</p>}
//                   </div>
//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <Field label="City / Town" name="city" value={form.city} onChange={updateField} error={errors.city} placeholder="City or town" required />
//                     <Field label="Landmark" name="landmark" value={form.landmark} onChange={updateField} placeholder="Near bus stand" />
//                   </div>
//                 </div>
//                 <div className="mt-5 rounded-2xl border border-theme-border bg-theme-surface-alt p-4 sm:p-6">
//                   <div className="flex flex-wrap items-center justify-between gap-3">
//                     <h3 className="flex items-center gap-2 font-extrabold text-theme-primary-dark"><Navigation size={19} /> Store GPS Coordinates</h3>
//                     <button type="button" onClick={useMyLocation} disabled={locationLoading} className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark hover:bg-theme-surface disabled:opacity-60">
//                       {locationLoading ? <LoaderCircle size={15} className="animate-spin" /> : <Navigation size={15} />}{locationLoading ? "Finding..." : "Use My Location"}
//                     </button>
//                   </div>
//                   <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                     <div>
//                       <label htmlFor="latitude" className="mb-2 block text-sm font-bold text-theme-ink">Latitude</label>
//                       <input id="latitude" type="number" step="any" value={coordinates.latitude} onChange={(event) => setCoordinates((previous) => ({ ...previous, latitude: event.target.value }))} placeholder="e.g. 14.5260881" className={inputClass} />
//                     </div>
//                     <div>
//                       <label htmlFor="longitude" className="mb-2 block text-sm font-bold text-theme-ink">Longitude</label>
//                       <input id="longitude" type="number" step="any" value={coordinates.longitude} onChange={(event) => setCoordinates((previous) => ({ ...previous, longitude: event.target.value }))} placeholder="e.g. 79.9010784" className={inputClass} />
//                     </div>
//                   </div>
//                   <div className="mt-4 h-[230px] overflow-hidden rounded-xl border border-theme-border bg-white sm:h-[300px]">
//                     <iframe key={mapQuery} title="Store location map" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} className="h-full w-full border-0" loading="lazy" />
//                   </div>
//                   <p className="mt-3 text-xs leading-5 text-theme-primary-dark">{coordinates.latitude ? `Coordinates captured: ${coordinates.latitude}, ${coordinates.longitude}` : "GPS coordinates are optional in the supplied API example. Use the location button to capture them."}</p>
//                 </div>
//               </section>

//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><FileText size={20} /> Delivery & Business Details</h2>
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field label="Delivery Radius (km)" name="radius" type="number" min="0.1" step="0.1" value={form.radius} onChange={updateField} error={errors.radius} required />
//                   <Field label="Delivery Charge (₹)" name="dCharge" type="number" min="0" step="1" value={form.dCharge} onChange={updateField} error={errors.dCharge} required />
//                   <Field label="Free Delivery Minimum (₹)" name="free_delivery_min" type="number" min="0" step="1" value={form.free_delivery_min} onChange={updateField} error={errors.free_delivery_min} required />
//                   <Field label="Estimated Delivery Time" name="deliveryTime" value={form.deliveryTime} onChange={updateField} error={errors.deliveryTime} placeholder="20 - 30 mins" required />
//                   <div>
//                     <label htmlFor="franchiseId" className="mb-2 block text-sm font-bold">Franchise *</label>
//                     <select id="franchiseId" name="franchiseId" value={form.franchiseId} onChange={updateField} disabled={loadingOwners || owners.length === 0} className={inputClass}>
//                       <option value="">{loadingOwners ? "Loading nearby franchises..." : "Select franchise"}</option>
//                       {owners.map((owner) => <option key={getFranchiseId(owner)} value={getFranchiseId(owner)}>{owner.name || owner.franchiseName || `Franchise ${getFranchiseId(owner)}`}{owner.city ? ` (${owner.city})` : ""}</option>)}
//                     </select>
//                     {errors.franchiseId && <p className="mt-1.5 text-xs text-red-600">{errors.franchiseId}</p>}
//                   </div>
//                   <Field label="Assigned Employee ID (createdBy)" name="createdBy" type="number" min="1" value={form.createdBy} onChange={updateField} error={errors.createdBy} placeholder="Employee ID from lookup" required />
//                   <Field label="GST Number (Optional)" name="gstNumber" value={form.gstNumber} onChange={updateField} error={errors.gstNumber} placeholder="15-character GSTIN" maxLength={15} />
//                   <Field label="FSSAI Number (Optional)" name="fssai" value={form.fssai} onChange={updateField} error={errors.fssai} placeholder="14-digit license number" maxLength={14} />
//                   <div>
//                     <label htmlFor="isVeg" className="mb-2 block text-sm font-bold">Store Food Type</label>
//                     <select id="isVeg" name="isVeg" value={form.isVeg} onChange={updateField} className={inputClass}><option value="YES">Vegetarian (YES)</option><option value="NO">Non-Vegetarian (NO)</option></select>
//                   </div>
//                   <div>
//                     <label htmlFor="storeType" className="mb-2 block text-sm font-bold">Store Type</label>
//                     <select id="storeType" name="storeType" value={form.storeType} onChange={updateField} className={inputClass}><option value="NEAR_BY">Nearby (NEAR_BY)</option></select>
//                   </div>
//                 </div>
//               </section>

//               <section>
//                 <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark"><MessageSquare size={20} /> Additional Comments</h2>
//                 <label htmlFor="comments" className="mb-2 block text-sm font-bold">Comments / Special Requirements (Optional)</label>
//                 <textarea id="comments" name="comments" rows={4} maxLength={2000} value={form.comments} onChange={updateField} placeholder="Tell us about your store or any special requirements..." className={inputClass} />
//                 <div className="mt-1 flex justify-between text-xs text-theme-ink-muted"><span>{errors.comments && <span className="text-red-600">{errors.comments}</span>}</span><span>{form.comments.length}/2000</span></div>
//                 <p className="mt-2 text-xs text-theme-ink-muted">Comments are kept in this form only; the supplied Store/update API has no comments field.</p>
//               </section>

//               {message && <div role="alert" className="rounded-xl border border-theme-border bg-theme-surface-alt p-4 text-sm font-medium text-theme-primary-dark">{message}</div>}
//               <div className="flex flex-col-reverse gap-3 border-t border-theme-border pt-6 sm:flex-row sm:justify-end">
//                 <button type="button" onClick={() => navigate("/store-registration")} disabled={submitting} className="rounded-xl border border-theme-border px-6 py-3 text-sm font-bold text-theme-ink-muted transition hover:bg-theme-surface">Cancel</button>
//                 <button type="submit" disabled={submitting || locationLoading || loadingLookups || loadingOwners || categories.length === 0 || owners.length === 0} className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-60">
//                   {submitting ? <><LoaderCircle size={18} className="animate-spin" /> Registering Store...</> : <><Send size={18} /> Register Store</>}
//                 </button>
//               </div>
//               <p className="text-center text-xs leading-5 text-theme-ink-muted">Phone Number 1 becomes the store owner's login username and password when the backend creates the store account.</p>
//             </form>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }




// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Store,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   FileText,
//   MessageSquare,
// } from "lucide-react";

// import { getFranchiseOwners } from "../api/franchiseOwnerApi";
// import { getEmployees } from "../api/employeeApi";

// // API configuration
// const API_BASE_URL = (
//   import.meta.env.VITE_API_BASE_URL || ""
// ).replace(/\/$/, "");

// const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";

// // Initial form values
// const initialForm = {
//   storeName: "",
//   ownerName: "",
//   email: "",
//   phoneOne: "",
//   phoneTwo: "",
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
//   comments: "",
//   isVeg: "YES",
//   storeType: "NEAR_BY",
// };

// // Common input styling
// const inputClass =
//   "w-full min-w-0 rounded-xl border border-theme-border bg-white px-4 py-3 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt disabled:cursor-not-allowed disabled:bg-gray-100";

// // Reusable input field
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
//         className="mb-2 block text-sm font-bold text-theme-ink"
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
//         <p className="mt-1.5 text-xs text-red-600">{error}</p>
//       )}
//     </div>
//   );
// }

// // Extract array from different API response structures
// function getListFromResponse(response) {
//   if (Array.isArray(response)) return response;
//   if (Array.isArray(response?.result)) return response.result;
//   if (Array.isArray(response?.data)) return response.data;
//   if (Array.isArray(response?.result?.data)) return response.result.data;
//   if (Array.isArray(response?.list)) return response.list;

//   return [];
// }

// // Category helpers
// function getCategoryId(category) {
//   return (
//     category?.id ??
//     category?.sectionId ??
//     category?.categoryId ??
//     category?.ID
//   );
// }

// function getCategoryName(category) {
//   return (
//     category?.name ??
//     category?.sectionName ??
//     category?.categoryName ??
//     category?.title ??
//     ""
//   );
// }

// // Franchise helpers
// function getFranchiseId(owner) {
//   return (
//     owner?.id ??
//     owner?.franchiseId ??
//     owner?.franchise_id
//   );
// }

// // Employee helpers
// function getEmployeeId(employee) {
//   return (
//     employee?.id ??
//     employee?.userId ??
//     employee?.user_id ??
//     employee?.employeeId ??
//     employee?.employee_id
//   );
// }

// function getEmployeeName(employee) {
//   const fullName =
//     employee?.name ||
//     employee?.fullName ||
//     employee?.userName ||
//     employee?.username ||
//     [
//       employee?.firstName,
//       employee?.lastName,
//     ]
//       .filter(Boolean)
//       .join(" ");

//   const id = getEmployeeId(employee);

//   return fullName || `Employee ${id}`;
// }

// // Form validation
// function validate(form, categories, owners, employees) {
//   const errors = {};

//   const phoneOne = form.phoneOne.replace(/\D/g, "");
//   const phoneTwo = form.phoneTwo.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2) {
//     errors.storeName = "Enter a valid store name.";
//   }

//   if (form.ownerName.trim().length < 2) {
//     errors.ownerName = "Enter the owner's name.";
//   }

//   if (!/^[6-9]\d{9}$/.test(phoneOne)) {
//     errors.phoneOne =
//       "Enter a valid 10-digit Indian mobile number.";
//   }

//   if (
//     phoneTwo &&
//     !/^[6-9]\d{9}$/.test(phoneTwo)
//   ) {
//     errors.phoneTwo =
//       "Enter a valid 10-digit Indian mobile number.";
//   }

//   if (
//     !form.sectionId ||
//     !categories.some(
//       (item) =>
//         String(getCategoryId(item)) === String(form.sectionId)
//     )
//   ) {
//     errors.sectionId =
//       "Select a valid store category loaded from the category API.";
//   }

//   if (form.address.trim().length < 5) {
//     errors.address = "Enter the complete store address.";
//   }

//   if (form.city.trim().length < 2) {
//     errors.city = "Enter the store city.";
//   }

//   if (
//     !Number.isFinite(Number(form.radius)) ||
//     Number(form.radius) <= 0
//   ) {
//     errors.radius = "Enter a valid delivery radius.";
//   }

//   if (
//     !Number.isFinite(Number(form.dCharge)) ||
//     Number(form.dCharge) < 0
//   ) {
//     errors.dCharge = "Enter a valid delivery charge.";
//   }

//   if (
//     !Number.isFinite(Number(form.free_delivery_min)) ||
//     Number(form.free_delivery_min) < 0
//   ) {
//     errors.free_delivery_min =
//       "Enter a valid free-delivery minimum.";
//   }

//   if (!form.deliveryTime.trim()) {
//     errors.deliveryTime =
//       "Enter the estimated delivery time.";
//   }

//   if (
//     !form.franchiseId ||
//     !owners.some(
//       (owner) =>
//         String(getFranchiseId(owner)) === String(form.franchiseId)
//     )
//   ) {
//     errors.franchiseId = "Select a valid franchise.";
//   }

//   // Employee dropdown validation
//   if (
//     !form.createdBy ||
//     !employees.some(
//       (employee) =>
//         String(getEmployeeId(employee)) === String(form.createdBy)
//     )
//   ) {
//     errors.createdBy = "Select a valid employee.";
//   }

//   if (
//     form.gstNumber &&
//     !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(
//       form.gstNumber.trim().toUpperCase()
//     )
//   ) {
//     errors.gstNumber =
//       "Enter a valid 15-character GSTIN.";
//   }

//   if (
//     form.fssai &&
//     !/^\d{14}$/.test(form.fssai.trim())
//   ) {
//     errors.fssai =
//       "Enter a valid 14-digit FSSAI number.";
//   }

//   if (form.comments.length > 2000) {
//     errors.comments =
//       "Comments cannot exceed 2000 characters.";
//   }

//   return errors;
// }

// export default function StoreRegistrationForm() {
//   const navigate = useNavigate();

//   // Form state
//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});

//   // API data states
//   const [categories, setCategories] = useState([]);
//   const [owners, setOwners] = useState([]);
//   const [employees, setEmployees] = useState([]);

//   // Loading states
//   const [loadingLookups, setLoadingLookups] = useState(true);
//   const [loadingOwners, setLoadingOwners] = useState(false);
//   const [loadingEmployees, setLoadingEmployees] = useState(true);

//   // API errors
//   const [lookupError, setLookupError] = useState("");
//   const [employeeError, setEmployeeError] = useState("");

//   // Location states
//   const [coordinates, setCoordinates] = useState({
//     latitude: "",
//     longitude: "",
//   });

//   const [locationLoading, setLocationLoading] = useState(false);

//   // Submission states
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [successStoreId, setSuccessStoreId] = useState("");

//   // --------------------------------
//   // 1. LOAD CATEGORY API
//   // --------------------------------

//   useEffect(() => {
//     let active = true;

//     const loadCategories = async () => {
//       setLoadingLookups(true);
//       setLookupError("");

//       try {
//         if (!API_BASE_URL) {
//           throw new Error(
//             "VITE_API_BASE_URL is not configured in your .env file."
//           );
//         }

//         if (!API_ACCESS_KEY) {
//           throw new Error(
//             "VITE_API_ACCESS_KEY is missing. Add the API key to your local .env file."
//           );
//         }

//         const response = await fetch(
//           `${API_BASE_URL}/Category/list`,
//           {
//             method: "GET",
//             headers: {
//               Accept: "application/json",
//               "api-access-key": API_ACCESS_KEY,
//             },
//           }
//         );

//         const responseText = await response.text();

//         let result;

//         try {
//           result = responseText
//             ? JSON.parse(responseText)
//             : {};
//         } catch {
//           throw new Error(
//             "Category API returned a non-JSON response."
//           );
//         }

//         if (!response.ok || result?.status === false) {
//           throw new Error(
//             result?.message ||
//               `Category lookup failed (${response.status}).`
//           );
//         }

//         const categoryList = getListFromResponse(result);

//         if (!categoryList.length) {
//           throw new Error(
//             "The Category API returned no categories."
//           );
//         }

//         if (active) {
//           setCategories(categoryList);
//         }
//       } catch (error) {
//         if (active) {
//           setLookupError(
//             error.message || "Unable to load categories."
//           );
//         }
//       } finally {
//         if (active) {
//           setLoadingLookups(false);
//         }
//       }
//     };

//     loadCategories();

//     return () => {
//       active = false;
//     };
//   }, []);

//   // --------------------------------
//   // 2. LOAD FRANCHISE OWNER API
//   // --------------------------------

//   useEffect(() => {
//     if (
//       !coordinates.latitude ||
//       !coordinates.longitude
//     ) {
//       return;
//     }

//     let active = true;

//     const loadOwners = async () => {
//       setLoadingOwners(true);
//       setLookupError("");

//       try {
//         const result = await getFranchiseOwners(
//           coordinates.latitude,
//           coordinates.longitude
//         );

//         const ownerList = getListFromResponse(result);

//         if (!ownerList.length) {
//           throw new Error(
//             "No nearby franchise owners were returned for this location."
//           );
//         }

//         if (active) {
//           setOwners(ownerList);
//         }
//       } catch (error) {
//         if (active) {
//           setOwners([]);
//           setLookupError(
//             error.message ||
//               "Unable to load nearby franchise owners."
//           );
//         }
//       } finally {
//         if (active) {
//           setLoadingOwners(false);
//         }
//       }
//     };

//     loadOwners();

//     return () => {
//       active = false;
//     };
//   }, [coordinates.latitude, coordinates.longitude]);

//   // --------------------------------
//   // 3. LOAD EMPLOYEE API
//   // --------------------------------

//   useEffect(() => {
//     let active = true;

//     const loadEmployees = async () => {
//       setLoadingEmployees(true);
//       setEmployeeError("");

//       try {
//         const result = await getEmployees();

//         const employeeList = getListFromResponse(result);

//         const validEmployees = employeeList.filter(
//           (employee) => getEmployeeId(employee) != null
//         );

//         if (!validEmployees.length) {
//           throw new Error(
//             "No valid employees were returned by the Employee API."
//           );
//         }

//         if (active) {
//           setEmployees(validEmployees);
//         }
//       } catch (error) {
//         if (active) {
//           setEmployees([]);
//           setEmployeeError(
//             error.message || "Unable to load employees."
//           );
//         }
//       } finally {
//         if (active) {
//           setLoadingEmployees(false);
//         }
//       }
//     };

//     loadEmployees();

//     return () => {
//       active = false;
//     };
//   }, []);

//   // --------------------------------
//   // 4. GOOGLE MAP QUERY
//   // --------------------------------

//   const mapQuery = useMemo(() => {
//     const query =
//       coordinates.latitude && coordinates.longitude
//         ? `${coordinates.latitude},${coordinates.longitude}`
//         : `${form.address} ${form.city}`.trim() || "India";

//     return encodeURIComponent(query);
//   }, [coordinates, form.address, form.city]);

//   // --------------------------------
//   // 5. UPDATE FORM FIELDS
//   // --------------------------------

//   const updateField = (event) => {
//     const { name, value } = event.target;

//     const nextValue =
//       name === "email"
//         ? value.toLowerCase()
//         : name === "gstNumber"
//         ? value.toUpperCase()
//         : value;

//     setForm((previous) => ({
//       ...previous,
//       [name]: nextValue,
//     }));

//     setErrors((previous) => ({
//       ...previous,
//       [name]: "",
//     }));

//     setMessage("");
//   };

//   // --------------------------------
//   // 6. GET CURRENT LOCATION
//   // --------------------------------

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage(
//         "Location is not supported by your browser."
//       );
//       return;
//     }

//     setLocationLoading(true);
//     setMessage("");

//     navigator.geolocation.getCurrentPosition(
//       async ({ coords }) => {
//         setCoordinates({
//           latitude: String(coords.latitude),
//           longitude: String(coords.longitude),
//         });

//         try {
//           const response = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1`
//           );

//           if (response.ok) {
//             const result = await response.json();
//             const a = result.address || {};

//             setForm((previous) => ({
//               ...previous,
//               address:
//                 result.display_name || previous.address,
//               city:
//                 a.city ||
//                 a.town ||
//                 a.village ||
//                 a.municipality ||
//                 a.suburb ||
//                 previous.city,
//               landmark:
//                 a.neighbourhood ||
//                 a.suburb ||
//                 a.road ||
//                 previous.landmark,
//             }));
//           }

//           setMessage(
//             "Location captured. Please verify the address and map pin."
//           );
//         } catch {
//           setMessage(
//             "Coordinates captured. Please enter the address manually."
//           );
//         } finally {
//           setLocationLoading(false);
//         }
//       },
//       (error) => {
//         setLocationLoading(false);

//         setMessage(
//           error.code === 1
//             ? "Location permission denied. Enter the address manually."
//             : "Unable to detect your location. Please try again."
//         );
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 12000,
//         maximumAge: 60000,
//       }
//     );
//   };

//   // --------------------------------
//   // 7. SUBMIT STORE REGISTRATION
//   // --------------------------------

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (submitting || locationLoading) return;

//     const validationErrors = validate(
//       form,
//       categories,
//       owners,
//       employees
//     );

//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length) {
//       setMessage(
//         "Please correct the highlighted fields before submitting."
//       );

//       document
//         .getElementById(Object.keys(validationErrors)[0])
//         ?.focus();

//       return;
//     }

//     if (!form.sectionId) {
//       setMessage(
//         "A category (sectionId) is required. Store creation has been stopped."
//       );
//       return;
//     }

//     // Store registration payload
//     const payload = {
//       id: "",
//       name: form.storeName.trim(),
//       sectionId: Number(form.sectionId),
//       cName: form.ownerName.trim(),
//       phoneOne: form.phoneOne.replace(/\D/g, ""),
//       phoneTwo: form.phoneTwo.replace(/\D/g, ""),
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

//       radius: Number(form.radius),
//       dCharge: Number(form.dCharge),
//       free_delivery_min: Number(form.free_delivery_min),
//       deliveryTime: form.deliveryTime.trim(),
//       gstNumber: form.gstNumber.trim().toUpperCase(),
//       fssai: form.fssai.trim(),
//       mail: form.email.trim().toLowerCase(),
//       franchiseId: Number(form.franchiseId),

//       // Selected employee ID from Employee API
//       createdBy: Number(form.createdBy),

//       isVeg: form.isVeg,
//       storeType: form.storeType,
//     };

//     setSubmitting(true);
//     setMessage("");

//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/Store/update`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//             "api-access-key": API_ACCESS_KEY,
//           },
//           body: JSON.stringify(payload),
//         }
//       );

//       const responseText = await response.text();

//       let result;

//       try {
//         result = responseText
//           ? JSON.parse(responseText)
//           : {};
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
//             "The API did not return result.id. The store has not been confirmed as saved. Check sectionId and the API response."
//         );
//       }

//       setSuccessStoreId(String(storeId));

//       setForm(initialForm);

//       setCoordinates({
//         latitude: "",
//         longitude: "",
//       });

//       setErrors({});

//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });
//     } catch (error) {
//       console.error(
//         "Store registration API error:",
//         error
//       );

//       setMessage(
//         error.message ||
//           "Unable to register the store. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // --------------------------------
//   // 8. PAGE UI
//   // --------------------------------

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-7 font-sans text-theme-ink sm:px-6 sm:py-12">
//       <div className="mx-auto max-w-5xl">

//         {/* Back Button */}
//         <button
//           type="button"
//           onClick={() => navigate("/store-registration")}
//           className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
//         >
//           <ArrowLeft size={18} />
//           Back to Store Partner
//         </button>

//         <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">

//           {/* Header */}
//           <div className="bg-theme-primary px-5 py-7 text-white sm:px-8 sm:py-9">
//             <div className="flex items-center gap-3">
//               <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15">
//                 <Store size={27} />
//               </span>

//               <div>
//                 <p className="text-xs font-bold uppercase tracking-widest text-white/80">
//                   Join Our Network
//                 </p>

//                 <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
//                   Store Registration
//                 </h1>
//               </div>
//             </div>

//             <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">
//               Enter your store details to register directly
//               with the EatProtein store system.
//             </p>
//           </div>

//           {/* SUCCESS SCREEN */}
//           {successStoreId ? (
//             <div className="px-5 py-16 text-center sm:px-8">
//               <CheckCircle2
//                 size={60}
//                 className="mx-auto text-theme-primary"
//               />

//               <h2 className="mt-5 text-2xl font-extrabold text-theme-ink">
//                 Store Registered Successfully!
//               </h2>

//               <p className="mt-3 text-sm text-theme-ink-muted">
//                 Your store ID is{" "}
//                 <strong>{successStoreId}</strong>.
//               </p>

//               <p className="mt-2 text-sm text-theme-ink-muted">
//                 The owner's login username and password
//                 are the phone number entered as Phone Number 1.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => navigate("/store-registration")}
//                 className="mt-7 rounded-xl bg-theme-accent px-6 py-3 font-bold text-white transition hover:bg-theme-accent-hover"
//               >
//                 Back to Store Partner
//               </button>
//             </div>
//           ) : (

//             /* REGISTRATION FORM */
//             <form
//               noValidate
//               onSubmit={handleSubmit}
//               className="space-y-8 p-5 sm:p-8 lg:p-10"
//             >

//               {/* LOOKUP ERROR */}
//               {lookupError && (
//                 <div
//                   role="alert"
//                   className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
//                 >
//                   {lookupError}

//                   <p className="mt-1">
//                     Check the API base URL, category response
//                     format, and franchise lookup function.
//                   </p>
//                 </div>
//               )}

//               {/* SECTION 1: STORE INFORMATION */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <Store size={20} />
//                   Store & Owner Information
//                 </h2>

//                 <div className="grid gap-5 sm:grid-cols-2">

//                   <Field
//                     label="Store Name"
//                     name="storeName"
//                     value={form.storeName}
//                     onChange={updateField}
//                     error={errors.storeName}
//                     placeholder="Your store name"
//                     required
//                     maxLength={100}
//                   />

//                   <Field
//                     label="Owner Name"
//                     name="ownerName"
//                     value={form.ownerName}
//                     onChange={updateField}
//                     error={errors.ownerName}
//                     placeholder="Owner's full name"
//                     required
//                     maxLength={80}
//                   />

//                   <Field
//                     label="Email Address"
//                     name="email"
//                     type="email"
//                     value={form.email}
//                     onChange={updateField}
//                     error={errors.email}
//                     placeholder="you@example.com"
//                     maxLength={254}
//                   />

//                   <Field
//                     label="Phone Number 1 (Owner Login)"
//                     name="phoneOne"
//                     type="tel"
//                     value={form.phoneOne}
//                     onChange={updateField}
//                     error={errors.phoneOne}
//                     placeholder="9876543210"
//                     required
//                     maxLength={10}
//                   />

//                   <Field
//                     label="Phone Number 2 (Optional)"
//                     name="phoneTwo"
//                     type="tel"
//                     value={form.phoneTwo}
//                     onChange={updateField}
//                     error={errors.phoneTwo}
//                     placeholder="Alternate mobile number"
//                     maxLength={10}
//                   />

//                   {/* CATEGORY DROPDOWN */}
//                   <div>
//                     <label
//                       htmlFor="sectionId"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Store Category *
//                     </label>

//                     <select
//                       id="sectionId"
//                       name="sectionId"
//                       value={form.sectionId}
//                       onChange={updateField}
//                       disabled={
//                         loadingLookups ||
//                         categories.length === 0
//                       }
//                       className={`${inputClass} ${
//                         errors.sectionId ? "border-red-400" : ""
//                       }`}
//                     >
//                       <option value="">
//                         {loadingLookups
//                           ? "Loading categories..."
//                           : "Select category"}
//                       </option>

//                       {categories.map((category) => (
//                         <option
//                           key={getCategoryId(category)}
//                           value={getCategoryId(category)}
//                         >
//                           {getCategoryName(category)}
//                         </option>
//                       ))}
//                     </select>

//                     {errors.sectionId && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.sectionId}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </section>

//               {/* SECTION 2: ADDRESS AND LOCATION */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <MapPin size={20} />
//                   Store Address & Location
//                 </h2>

//                 <div className="grid gap-5">
//                   <div>
//                     <label
//                       htmlFor="address"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Complete Address *
//                     </label>

//                     <textarea
//                       id="address"
//                       name="address"
//                       rows={3}
//                       maxLength={500}
//                       value={form.address}
//                       onChange={updateField}
//                       placeholder="Street, area and town"
//                       className={`${inputClass} ${
//                         errors.address ? "border-red-400" : ""
//                       }`}
//                     />

//                     {errors.address && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.address}
//                       </p>
//                     )}
//                   </div>

//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <Field
//                       label="City / Town"
//                       name="city"
//                       value={form.city}
//                       onChange={updateField}
//                       error={errors.city}
//                       placeholder="City or town"
//                       required
//                     />

//                     <Field
//                       label="Landmark"
//                       name="landmark"
//                       value={form.landmark}
//                       onChange={updateField}
//                       placeholder="Near bus stand"
//                     />
//                   </div>
//                 </div>

//                 {/* GPS LOCATION */}
//                 <div className="mt-5 rounded-2xl border border-theme-border bg-theme-surface-alt p-4 sm:p-6">

//                   <div className="flex flex-wrap items-center justify-between gap-3">
//                     <h3 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                       <Navigation size={19} />
//                       Store GPS Coordinates
//                     </h3>

//                     <button
//                       type="button"
//                       onClick={useMyLocation}
//                       disabled={locationLoading}
//                       className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark hover:bg-theme-surface disabled:opacity-60"
//                     >
//                       {locationLoading ? (
//                         <LoaderCircle
//                           size={15}
//                           className="animate-spin"
//                         />
//                       ) : (
//                         <Navigation size={15} />
//                       )}

//                       {locationLoading
//                         ? "Finding..."
//                         : "Use My Location"}
//                     </button>
//                   </div>

//                   <div className="mt-4 grid gap-4 sm:grid-cols-2">

//                     <div>
//                       <label
//                         htmlFor="latitude"
//                         className="mb-2 block text-sm font-bold text-theme-ink"
//                       >
//                         Latitude
//                       </label>

//                       <input
//                         id="latitude"
//                         type="number"
//                         step="any"
//                         value={coordinates.latitude}
//                         onChange={(event) =>
//                           setCoordinates((previous) => ({
//                             ...previous,
//                             latitude: event.target.value,
//                           }))
//                         }
//                         placeholder="e.g. 14.5260881"
//                         className={inputClass}
//                       />
//                     </div>

//                     <div>
//                       <label
//                         htmlFor="longitude"
//                         className="mb-2 block text-sm font-bold text-theme-ink"
//                       >
//                         Longitude
//                       </label>

//                       <input
//                         id="longitude"
//                         type="number"
//                         step="any"
//                         value={coordinates.longitude}
//                         onChange={(event) =>
//                           setCoordinates((previous) => ({
//                             ...previous,
//                             longitude: event.target.value,
//                           }))
//                         }
//                         placeholder="e.g. 79.9010784"
//                         className={inputClass}
//                       />
//                     </div>
//                   </div>

//                   {/* GOOGLE MAP */}
//                   <div className="mt-4 h-[230px] overflow-hidden rounded-xl border border-theme-border bg-white sm:h-[300px]">
//                     <iframe
//                       key={mapQuery}
//                       title="Store location map"
//                       src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
//                       className="h-full w-full border-0"
//                       loading="lazy"
//                     />
//                   </div>

//                   <p className="mt-3 text-xs leading-5 text-theme-primary-dark">
//                     {coordinates.latitude
//                       ? `Coordinates captured: ${coordinates.latitude}, ${coordinates.longitude}`
//                       : "GPS coordinates are optional in the supplied API example. Use the location button to capture them."}
//                   </p>
//                 </div>
//               </section>

//               {/* SECTION 3: DELIVERY AND BUSINESS */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <FileText size={20} />
//                   Delivery & Business Details
//                 </h2>

//                 <div className="grid gap-5 sm:grid-cols-2">

//                   <Field
//                     label="Delivery Radius (km)"
//                     name="radius"
//                     type="number"
//                     min="0.1"
//                     step="0.1"
//                     value={form.radius}
//                     onChange={updateField}
//                     error={errors.radius}
//                     required
//                   />

//                   <Field
//                     label="Delivery Charge (₹)"
//                     name="dCharge"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.dCharge}
//                     onChange={updateField}
//                     error={errors.dCharge}
//                     required
//                   />

//                   <Field
//                     label="Free Delivery Minimum (₹)"
//                     name="free_delivery_min"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.free_delivery_min}
//                     onChange={updateField}
//                     error={errors.free_delivery_min}
//                     required
//                   />

//                   <Field
//                     label="Estimated Delivery Time"
//                     name="deliveryTime"
//                     value={form.deliveryTime}
//                     onChange={updateField}
//                     error={errors.deliveryTime}
//                     placeholder="20 - 30 mins"
//                     required
//                   />

//                   {/* FRANCHISE DROPDOWN */}
//                   <div>
//                     <label
//                       htmlFor="franchiseId"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Franchise *
//                     </label>

//                     <select
//                       id="franchiseId"
//                       name="franchiseId"
//                       value={form.franchiseId}
//                       onChange={updateField}
//                       disabled={
//                         loadingOwners ||
//                         owners.length === 0
//                       }
//                       className={`${inputClass} ${
//                         errors.franchiseId ? "border-red-400" : ""
//                       }`}
//                     >
//                       <option value="">
//                         {loadingOwners
//                           ? "Loading nearby franchises..."
//                           : "Select franchise"}
//                       </option>

//                       {owners.map((owner) => (
//                         <option
//                           key={getFranchiseId(owner)}
//                           value={getFranchiseId(owner)}
//                         >
//                           {owner.name ||
//                             owner.franchiseName ||
//                             `Franchise ${getFranchiseId(owner)}`}
//                           {owner.city ? ` (${owner.city})` : ""}
//                         </option>
//                       ))}
//                     </select>

//                     {errors.franchiseId && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.franchiseId}
//                       </p>
//                     )}
//                   </div>

//                   {/* NEW EMPLOYEE DROPDOWN */}
//                   <div>
//                     <label
//                       htmlFor="createdBy"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Assigned Employee (Created By) *
//                     </label>

//                     <select
//                       id="createdBy"
//                       name="createdBy"
//                       value={form.createdBy}
//                       onChange={updateField}
//                       disabled={
//                         loadingEmployees ||
//                         employees.length === 0
//                       }
//                       className={`${inputClass} ${
//                         errors.createdBy ? "border-red-400" : ""
//                       }`}
//                     >
//                       <option value="">
//                         {loadingEmployees
//                           ? "Loading employees..."
//                           : employees.length === 0
//                           ? "No employees available"
//                           : "Select employee"}
//                       </option>

//                       {employees.map((employee) => (
//                         <option
//                           key={getEmployeeId(employee)}
//                           value={getEmployeeId(employee)}
//                         >
//                           {getEmployeeName(employee)}
//                         </option>
//                       ))}
//                     </select>

//                     {errors.createdBy && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.createdBy}
//                       </p>
//                     )}

//                     {employeeError && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {employeeError}
//                       </p>
//                     )}
//                   </div>

//                   <Field
//                     label="GST Number (Optional)"
//                     name="gstNumber"
//                     value={form.gstNumber}
//                     onChange={updateField}
//                     error={errors.gstNumber}
//                     placeholder="15-character GSTIN"
//                     maxLength={15}
//                   />

//                   <Field
//                     label="FSSAI Number (Optional)"
//                     name="fssai"
//                     value={form.fssai}
//                     onChange={updateField}
//                     error={errors.fssai}
//                     placeholder="14-digit license number"
//                     maxLength={14}
//                   />

//                   {/* FOOD TYPE */}
//                   <div>
//                     <label
//                       htmlFor="isVeg"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Store Food Type
//                     </label>

//                     <select
//                       id="isVeg"
//                       name="isVeg"
//                       value={form.isVeg}
//                       onChange={updateField}
//                       className={inputClass}
//                     >
//                       <option value="YES">
//                         Vegetarian (YES)
//                       </option>

//                       <option value="NO">
//                         Non-Vegetarian (NO)
//                       </option>
//                     </select>
//                   </div>

//                   {/* STORE TYPE */}
//                   <div>
//                     <label
//                       htmlFor="storeType"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Store Type
//                     </label>

//                     <select
//                       id="storeType"
//                       name="storeType"
//                       value={form.storeType}
//                       onChange={updateField}
//                       className={inputClass}
//                     >
//                       <option value="NEAR_BY">
//                         Nearby (NEAR_BY)
//                       </option>
//                     </select>
//                   </div>
//                 </div>
//               </section>

//               {/* SECTION 4: COMMENTS */}
//               <section>
//                 <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <MessageSquare size={20} />
//                   Additional Comments
//                 </h2>

//                 <label
//                   htmlFor="comments"
//                   className="mb-2 block text-sm font-bold"
//                 >
//                   Comments / Special Requirements (Optional)
//                 </label>

//                 <textarea
//                   id="comments"
//                   name="comments"
//                   rows={4}
//                   maxLength={2000}
//                   value={form.comments}
//                   onChange={updateField}
//                   placeholder="Tell us about your store or any special requirements..."
//                   className={inputClass}
//                 />

//                 <div className="mt-1 flex justify-between text-xs text-theme-ink-muted">
//                   <span>
//                     {errors.comments && (
//                       <span className="text-red-600">
//                         {errors.comments}
//                       </span>
//                     )}
//                   </span>

//                   <span>
//                     {form.comments.length}/2000
//                   </span>
//                 </div>

//                 <p className="mt-2 text-xs text-theme-ink-muted">
//                   Comments are kept in this form only;
//                   the supplied Store/update API has no comments field.
//                 </p>
//               </section>

//               {/* FORM MESSAGE */}
//               {message && (
//                 <div
//                   role="alert"
//                   className="rounded-xl border border-theme-border bg-theme-surface-alt p-4 text-sm font-medium text-theme-primary-dark"
//                 >
//                   {message}
//                 </div>
//               )}

//               {/* SUBMIT BUTTONS */}
//               <div className="flex flex-col-reverse gap-3 border-t border-theme-border pt-6 sm:flex-row sm:justify-end">

//                 <button
//                   type="button"
//                   onClick={() => navigate("/store-registration")}
//                   disabled={submitting}
//                   className="rounded-xl border border-theme-border px-6 py-3 text-sm font-bold text-theme-ink-muted transition hover:bg-theme-surface"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={
//                     submitting ||
//                     locationLoading ||
//                     loadingLookups ||
//                     loadingOwners ||
//                     loadingEmployees ||
//                     categories.length === 0 ||
//                     owners.length === 0 ||
//                     employees.length === 0
//                   }
//                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {submitting ? (
//                     <>
//                       <LoaderCircle
//                         size={18}
//                         className="animate-spin"
//                       />
//                       Registering Store...
//                     </>
//                   ) : (
//                     <>
//                       <Send size={18} />
//                       Register Store
//                     </>
//                   )}
//                 </button>
//               </div>

//               <p className="text-center text-xs leading-5 text-theme-ink-muted">
//                 Phone Number 1 becomes the store owner's
//                 login username and password when the backend
//                 creates the store account.
//               </p>
//             </form>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }




// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Store,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   FileText,
//   MessageSquare,
//   ImagePlus,
//   Upload,
//   X,
// } from "lucide-react";

// import { getFranchiseOwners } from "../api/franchiseOwnerApi";
// //import { getEmployees } from "../api/employeeApi";
// import { uploadStoreImage } from "../api/storeApi";

// // API configuration
// const API_BASE_URL = (
//   import.meta.env.VITE_API_BASE_URL || ""
// ).replace(/\/$/, "");

// const API_ACCESS_KEY =
//   import.meta.env.VITE_API_ACCESS_KEY || "";

// // Initial form values
// const initialForm = {
//   storeName: "",
//   ownerName: "",
//   email: "",
//   phoneOne: "",
//   phoneTwo: "",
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
//   comments: "",
//   isVeg: "YES",
//   storeType: "NEAR_BY",
// };

// // Common input styling
// const inputClass =
//   "w-full min-w-0 rounded-xl border border-theme-border bg-white px-4 py-3 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt disabled:cursor-not-allowed disabled:bg-gray-100";

// // Reusable input field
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
//         className="mb-2 block text-sm font-bold text-theme-ink"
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
//         <p className="mt-1.5 text-xs text-red-600">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// // Extract array from different API response structures
// function getListFromResponse(response) {
//   if (Array.isArray(response)) return response;
//   if (Array.isArray(response?.result)) return response.result;
//   if (Array.isArray(response?.data)) return response.data;
//   if (Array.isArray(response?.result?.data)) {
//     return response.result.data;
//   }
//   if (Array.isArray(response?.list)) return response.list;

//   return [];
// }

// // Category helpers
// function getCategoryId(category) {
//   return (
//     category?.id ??
//     category?.sectionId ??
//     category?.categoryId ??
//     category?.ID
//   );
// }

// function getCategoryName(category) {
//   return (
//     category?.name ??
//     category?.sectionName ??
//     category?.categoryName ??
//     category?.title ??
//     ""
//   );
// }

// // Franchise helpers
// function getFranchiseId(owner) {
//   return (
//     owner?.id ??
//     owner?.franchiseId ??
//     owner?.franchise_id
//   );
// }

// // Employee helpers
// function getEmployeeId(employee) {
//   return (
//     employee?.id ??
//     employee?.userId ??
//     employee?.user_id ??
//     employee?.employeeId ??
//     employee?.employee_id
//   );
// }

// function getEmployeeName(employee) {
//   const fullName =
//     employee?.name ||
//     employee?.fullName ||
//     employee?.userName ||
//     employee?.username ||
//     [
//       employee?.firstName,
//       employee?.lastName,
//     ]
//       .filter(Boolean)
//       .join(" ");

//   const id = getEmployeeId(employee);

//   return fullName || `Employee ${id}`;
// }

// // Form validation
// function validate(form, categories, owners) {         //employees removed from parameters
//   const errors = {};

//   const phoneOne = form.phoneOne.replace(/\D/g, "");
//   const phoneTwo = form.phoneTwo.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2) {
//     errors.storeName = "Enter a valid store name.";
//   }

//   if (form.ownerName.trim().length < 2) {
//     errors.ownerName = "Enter the owner's name.";
//   }

//   if (!/^[6-9]\d{9}$/.test(phoneOne)) {
//     errors.phoneOne =
//       "Enter a valid 10-digit Indian mobile number.";
//   }

//   if (
//     phoneTwo &&
//     !/^[6-9]\d{9}$/.test(phoneTwo)
//   ) {
//     errors.phoneTwo =
//       "Enter a valid 10-digit Indian mobile number.";
//   }

//   if (
//     !form.sectionId ||
//     !categories.some(
//       (item) =>
//         String(getCategoryId(item)) ===
//         String(form.sectionId)
//     )
//   ) {
//     errors.sectionId =
//       "Select a valid store category loaded from the category API.";
//   }

//   if (form.address.trim().length < 5) {
//     errors.address = "Enter the complete store address.";
//   }

//   if (form.city.trim().length < 2) {
//     errors.city = "Enter the store city.";
//   }

//   if (
//     !Number.isFinite(Number(form.radius)) ||
//     Number(form.radius) <= 0
//   ) {
//     errors.radius = "Enter a valid delivery radius.";
//   }

//   if (
//     !Number.isFinite(Number(form.dCharge)) ||
//     Number(form.dCharge) < 0
//   ) {
//     errors.dCharge = "Enter a valid delivery charge.";
//   }

//   if (
//     !Number.isFinite(Number(form.free_delivery_min)) ||
//     Number(form.free_delivery_min) < 0
//   ) {
//     errors.free_delivery_min =
//       "Enter a valid free-delivery minimum.";
//   }

//   if (!form.deliveryTime.trim()) {
//     errors.deliveryTime =
//       "Enter the estimated delivery time.";
//   }

//   if (
//     !form.franchiseId ||
//     !owners.some(
//       (owner) =>
//         String(getFranchiseId(owner)) ===
//         String(form.franchiseId)
//     )
//   ) {
//     errors.franchiseId = "Select a valid franchise.";
//   }

//   // if (
//   //   !form.createdBy ||
//   //   !employees.some(
//   //     (employee) =>
//   //       String(getEmployeeId(employee)) ===
//   //       String(form.createdBy)
//   //   )
//   // ) {
//   //   errors.createdBy = "Select a valid employee.";
//   // }

//   if (
//     form.gstNumber &&
//     !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(
//       form.gstNumber.trim().toUpperCase()
//     )
//   ) {
//     errors.gstNumber =
//       "Enter a valid 15-character GSTIN.";
//   }

//   if (
//     form.fssai &&
//     !/^\d{14}$/.test(form.fssai.trim())
//   ) {
//     errors.fssai =
//       "Enter a valid 14-digit FSSAI number.";
//   }

//   if (form.comments.length > 2000) {
//     errors.comments =
//       "Comments cannot exceed 2000 characters.";
//   }

//   return errors;
// }

// export default function StoreRegistrationForm() {
//   const navigate = useNavigate();

//   // Form state
//   const [form, setForm] = useState(initialForm);
//   const [errors, setErrors] = useState({});

//   // API data states
//   const [categories, setCategories] = useState([]);
//   const [owners, setOwners] = useState([]);
//   //const [employees, setEmployees] = useState([]);

//   // Loading states
//   const [loadingLookups, setLoadingLookups] = useState(true);
//   const [loadingOwners, setLoadingOwners] = useState(false);
//   //const [loadingEmployees, setLoadingEmployees] = useState(true);

//   // API errors
//   const [lookupError, setLookupError] = useState("");
//   //const [employeeError, setEmployeeError] = useState("");

//   // Location states
//   const [coordinates, setCoordinates] = useState({
//     latitude: "",
//     longitude: "",
//   });

//   const [locationLoading, setLocationLoading] = useState(false);

//   // Store submission states
//   const [submitting, setSubmitting] = useState(false);
//   const [message, setMessage] = useState("");
//   const [successStoreId, setSuccessStoreId] = useState("");

//   // Store image states
//   const [storeImage, setStoreImage] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");
//   const [imageUploading, setImageUploading] = useState(false);
//   const [imageUploadStatus, setImageUploadStatus] = useState("idle");
//   const [imageUploadError, setImageUploadError] = useState("");

//   // --------------------------------
//   // 1. STORE IMAGE PREVIEW
//   // --------------------------------

//   useEffect(() => {
//     if (!storeImage) {
//       setImagePreview("");
//       return;
//     }

//     const previewUrl = URL.createObjectURL(storeImage);

//     setImagePreview(previewUrl);

//     return () => {
//       URL.revokeObjectURL(previewUrl);
//     };
//   }, [storeImage]);

//   // --------------------------------
//   // 2. LOAD CATEGORY API
//   // --------------------------------

//   useEffect(() => {
//     let active = true;

//     const loadCategories = async () => {
//       setLoadingLookups(true);
//       setLookupError("");

//       try {
//         if (!API_BASE_URL) {
//           throw new Error(
//             "VITE_API_BASE_URL is not configured in your .env file."
//           );
//         }

//         if (!API_ACCESS_KEY) {
//           throw new Error(
//             "VITE_API_ACCESS_KEY is missing. Add the API key to your local .env file."
//           );
//         }

//         const response = await fetch(
//           `${API_BASE_URL}/Category/list`,
//           {
//             method: "GET",
//             headers: {
//               Accept: "application/json",
//               "api-access-key": API_ACCESS_KEY,
//             },
//           }
//         );

//         const responseText = await response.text();

//         let result;

//         try {
//           result = responseText
//             ? JSON.parse(responseText)
//             : {};
//         } catch {
//           throw new Error(
//             "Category API returned a non-JSON response."
//           );
//         }

//         if (!response.ok || result?.status === false) {
//           throw new Error(
//             result?.message ||
//               `Category lookup failed (${response.status}).`
//           );
//         }

//         const categoryList = getListFromResponse(result);

//         if (!categoryList.length) {
//           throw new Error(
//             "The Category API returned no categories."
//           );
//         }

//         if (active) {
//           setCategories(categoryList);
//         }
//       } catch (error) {
//         if (active) {
//           setLookupError(
//             error.message || "Unable to load categories."
//           );
//         }
//       } finally {
//         if (active) {
//           setLoadingLookups(false);
//         }
//       }
//     };

//     loadCategories();

//     return () => {
//       active = false;
//     };
//   }, []);

//   // --------------------------------
//   // 3. LOAD FRANCHISE OWNER API
//   // --------------------------------

//   useEffect(() => {
//     if (
//       !coordinates.latitude ||
//       !coordinates.longitude
//     ) {
//       return;
//     }

//     let active = true;

//     const loadOwners = async () => {
//       setLoadingOwners(true);
//       setLookupError("");

//       try {
//         const result = await getFranchiseOwners(
//           coordinates.latitude,
//           coordinates.longitude
//         );

//         const ownerList = getListFromResponse(result);

//         if (!ownerList.length) {
//           throw new Error(
//             "No nearby franchise owners were returned for this location."
//           );
//         }

//         if (active) {
//           setOwners(ownerList);
//         }
//       } catch (error) {
//         if (active) {
//           setOwners([]);
//           setLookupError(
//             error.message ||
//               "Unable to load nearby franchise owners."
//           );
//         }
//       } finally {
//         if (active) {
//           setLoadingOwners(false);
//         }
//       }
//     };

//     loadOwners();

//     return () => {
//       active = false;
//     };
//   }, [coordinates.latitude, coordinates.longitude]);

//   // --------------------------------
//   // 4. LOAD EMPLOYEE API
//   // --------------------------------

//   // useEffect(() => {
//   //   let active = true;

//   //   const loadEmployees = async () => {
//   //     setLoadingEmployees(true);
//   //     setEmployeeError("");

//   //     try {
//   //       const result = await getEmployees();

//   //       const employeeList = getListFromResponse(result);

//   //       const validEmployees = employeeList.filter(
//   //         (employee) => getEmployeeId(employee) != null
//   //       );

//   //       if (!validEmployees.length) {
//   //         throw new Error(
//   //           "No valid employees were returned by the Employee API."
//   //         );
//   //       }

//   //       if (active) {
//   //         setEmployees(validEmployees);
//   //       }
//   //     } catch (error) {
//   //       if (active) {
//   //         setEmployees([]);
//   //         setEmployeeError(
//   //           error.message || "Unable to load employees."
//   //         );
//   //       }
//   //     } finally {
//   //       if (active) {
//   //         setLoadingEmployees(false);
//   //       }
//   //     }
//   //   };

//   //   loadEmployees();

//   //   return () => {
//   //     active = false;
//   //   };
//   // }, []);

//   // --------------------------------
//   // 5. GOOGLE MAP QUERY
//   // --------------------------------

//   const mapQuery = useMemo(() => {
//     const query =
//       coordinates.latitude && coordinates.longitude
//         ? `${coordinates.latitude},${coordinates.longitude}`
//         : `${form.address} ${form.city}`.trim() || "India";

//     return encodeURIComponent(query);
//   }, [coordinates, form.address, form.city]);

//   // --------------------------------
//   // 6. UPDATE FORM FIELDS
//   // --------------------------------

//   const updateField = (event) => {
//     const { name, value } = event.target;

//     const nextValue =
//       name === "email"
//         ? value.toLowerCase()
//         : name === "gstNumber"
//         ? value.toUpperCase()
//         : value;

//     setForm((previous) => ({
//       ...previous,
//       [name]: nextValue,
//     }));

//     setErrors((previous) => ({
//       ...previous,
//       [name]: "",
//     }));

//     setMessage("");
//   };

//   // --------------------------------
//   // 7. STORE IMAGE SELECTION
//   // --------------------------------

//   const handleStoreImageChange = (event) => {
//     const file = event.target.files?.[0];

//     if (!file) return;

//     // Check that the selected file is an image
//     if (!file.type.startsWith("image/")) {
//       setImageUploadError(
//         "Please select a valid image file."
//       );
//       setImageUploadStatus("error");
//       event.target.value = "";
//       return;
//     }

//     // Maximum file size: 5 MB
//     if (file.size > 5 * 1024 * 1024) {
//       setImageUploadError(
//         "Image size must be less than 5 MB."
//       );
//       setImageUploadStatus("error");
//       event.target.value = "";
//       return;
//     }

//     setStoreImage(file);
//     setImageUploadError("");
//     setImageUploadStatus("idle");
//   };

//   // --------------------------------
//   // 8. UPLOAD STORE IMAGE API
//   // --------------------------------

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

//     try {
//       const result = await uploadStoreImage(
//         storeId,
//         storeImage
//       );

//       console.log(
//         "Store image upload response:",
//         result
//       );

//       setImageUploadStatus("success");
//       setImageUploadError("");
//       setStoreImage(null);

//       return true;
//     } catch (error) {
//       console.error(
//         "Store image upload error:",
//         error
//       );

//       setImageUploadStatus("error");
//       setImageUploadError(
//         error.message || "Unable to upload store image."
//       );

//       return false;
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   // --------------------------------
//   // 9. GET CURRENT LOCATION
//   // --------------------------------

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage(
//         "Location is not supported by your browser."
//       );
//       return;
//     }

//     setLocationLoading(true);
//     setMessage("");

//     navigator.geolocation.getCurrentPosition(
//       async ({ coords }) => {
//         setCoordinates({
//           latitude: String(coords.latitude),
//           longitude: String(coords.longitude),
//         });

//         try {
//           const response = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&addressdetails=1`
//           );

//           if (response.ok) {
//             const result = await response.json();
//             const a = result.address || {};

//             setForm((previous) => ({
//               ...previous,
//               address:
//                 result.display_name || previous.address,
//               city:
//                 a.city ||
//                 a.town ||
//                 a.village ||
//                 a.municipality ||
//                 a.suburb ||
//                 previous.city,
//               landmark:
//                 a.neighbourhood ||
//                 a.suburb ||
//                 a.road ||
//                 previous.landmark,
//             }));
//           }

//           setMessage(
//             "Location captured. Please verify the address and map pin."
//           );
//         } catch {
//           setMessage(
//             "Coordinates captured. Please enter the address manually."
//           );
//         } finally {
//           setLocationLoading(false);
//         }
//       },
//       (error) => {
//         setLocationLoading(false);

//         setMessage(
//           error.code === 1
//             ? "Location permission denied. Enter the address manually."
//             : "Unable to detect your location. Please try again."
//         );
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 12000,
//         maximumAge: 60000,
//       }
//     );
//   };

//   // --------------------------------
//   // 10. SUBMIT STORE REGISTRATION
//   // --------------------------------

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (submitting || locationLoading || imageUploading) {
//       return;
//     }

//     const validationErrors = validate(
//       form,
//       categories,
//       owners,
//       //employees
//     );

//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length) {
//       setMessage(
//         "Please correct the highlighted fields before submitting."
//       );

//       document
//         .getElementById(Object.keys(validationErrors)[0])
//         ?.focus();

//       return;
//     }

//     if (!form.sectionId) {
//       setMessage(
//         "A category (sectionId) is required. Store creation has been stopped."
//       );
//       return;
//     }

//     // Store registration payload
//     const payload = {
//       id: "",
//       name: form.storeName.trim(),
//       sectionId: Number(form.sectionId),
//       cName: form.ownerName.trim(),
//       phoneOne: form.phoneOne.replace(/\D/g, ""),
//       phoneTwo: form.phoneTwo.replace(/\D/g, ""),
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

//       radius: Number(form.radius),
//       dCharge: Number(form.dCharge),
//       free_delivery_min: Number(form.free_delivery_min),
//       deliveryTime: form.deliveryTime.trim(),
//       gstNumber: form.gstNumber.trim().toUpperCase(),
//       fssai: form.fssai.trim(),
//       mail: form.email.trim().toLowerCase(),
//       franchiseId: Number(form.franchiseId),
//       createdBy: Number(form.createdBy),
//       isVeg: form.isVeg,
//       storeType: form.storeType,
//     };

//     setSubmitting(true);
//     setMessage("");

//     try {
//       // First: create the store
//       const response = await fetch(
//         `${API_BASE_URL}/Store/update`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//             "api-access-key": API_ACCESS_KEY,
//           },
//           body: JSON.stringify(payload),
//         }
//       );

//       const responseText = await response.text();

//       let result;

//       try {
//         result = responseText
//           ? JSON.parse(responseText)
//           : {};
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

//       // Read the new store ID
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
//             "The API did not return a store ID. Check the Store/update response before proceeding."
//         );
//       }

//       // Save the created store ID immediately.
//       // Do not create the store again if image upload fails.
//       setSuccessStoreId(String(storeId));

//       setForm(initialForm);

//       setCoordinates({
//         latitude: "",
//         longitude: "",
//       });

//       setErrors({});

//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });

//       // Second: upload image if the user selected one
//       if (storeImage) {
//         await handleStoreImageUpload(storeId);
//       } else {
//         setImageUploadStatus("skipped");
//       }
//     } catch (error) {
//       console.error(
//         "Store registration API error:",
//         error
//       );

//       setMessage(
//         error.message ||
//           "Unable to register the store. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // --------------------------------
//   // 11. PAGE UI
//   // --------------------------------

//   return (
//     <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-7 font-sans text-theme-ink sm:px-6 sm:py-12">
//       <div className="mx-auto max-w-5xl">

//         {/* Back Button */}
//         <button
//           type="button"
//           onClick={() => navigate("/store-registration")}
//           className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
//         >
//           <ArrowLeft size={18} />
//           Back to Store Partner
//         </button>

//         <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">

//           {/* Header */}
//           <div className="bg-theme-primary px-5 py-7 text-white sm:px-8 sm:py-9">
//             <div className="flex items-center gap-3">
//               <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15">
//                 <Store size={27} />
//               </span>

//               <div>
//                 <p className="text-xs font-bold uppercase tracking-widest text-white/80">
//                   Join Our Network
//                 </p>

//                 <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
//                   Store Registration
//                 </h1>
//               </div>
//             </div>

//             <p className="mt-3 max-w-2xl text-sm leading-6 text-white/85">
//               Enter your store details to register directly
//               with the EatProtein store system.
//             </p>
//           </div>

//           {/* -------------------------------- */}
//           {/* SUCCESS SCREEN */}
//           {/* -------------------------------- */}

//           {successStoreId ? (
//             <div className="px-5 py-12 text-center sm:px-8 sm:py-16">
//               <CheckCircle2
//                 size={60}
//                 className="mx-auto text-theme-primary"
//               />

//               <h2 className="mt-5 text-2xl font-extrabold text-theme-ink">
//                 Store Registered Successfully!
//               </h2>

//               <p className="mt-3 text-sm text-theme-ink-muted">
//                 Your store ID is{" "}
//                 <strong>{successStoreId}</strong>.
//               </p>

//               <p className="mt-2 text-sm text-theme-ink-muted">
//                 The owner's login username and password
//                 are the phone number entered as Phone Number 1.
//               </p>

//               {/* IMAGE UPLOAD RESULT */}
//               <div className="mx-auto mt-7 max-w-md rounded-2xl border border-theme-border bg-theme-surface-alt p-5 text-left">

//                 <h3 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                   <ImagePlus size={19} />
//                   Store Image
//                 </h3>

//                 {imageUploadStatus === "success" && (
//                   <div className="mt-4 flex items-center gap-2 text-sm font-bold text-green-700">
//                     <CheckCircle2 size={19} />
//                     Store image uploaded successfully!
//                   </div>
//                 )}

//                 {imageUploadStatus === "error" && (
//                   <div
//                     role="alert"
//                     className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
//                   >
//                     <p className="font-bold">
//                       Store created, but image upload failed.
//                     </p>

//                     <p className="mt-1">
//                       {imageUploadError}
//                     </p>
//                   </div>
//                 )}

//                 {imageUploadStatus === "skipped" && (
//                   <p className="mt-3 text-sm text-theme-ink-muted">
//                     No store image was selected during registration.
//                   </p>
//                 )}

//                 {/* Retry / select image */}
//                 {imageUploadStatus !== "success" && (
//                   <div className="mt-4 space-y-3">

//                     <label
//                       htmlFor="retryStoreImage"
//                       className="block text-sm font-bold text-theme-ink"
//                     >
//                       {storeImage
//                         ? "Selected Image"
//                         : "Choose a Store Image"}
//                     </label>

//                     <input
//                       id="retryStoreImage"
//                       type="file"
//                       accept="image/*"
//                       onChange={handleStoreImageChange}
//                       disabled={imageUploading}
//                       className="w-full rounded-xl border border-theme-border bg-white p-3 text-xs"
//                     />

//                     {imagePreview && (
//                       <img
//                         src={imagePreview}
//                         alt="Selected store"
//                         className="mx-auto h-40 w-full rounded-xl border border-theme-border bg-white object-contain"
//                       />
//                     )}

//                     {imageUploadError && (
//                       <p className="text-xs text-red-600">
//                         {imageUploadError}
//                       </p>
//                     )}

//                     <button
//                       type="button"
//                       disabled={!storeImage || imageUploading}
//                       onClick={() =>
//                         handleStoreImageUpload(successStoreId)
//                       }
//                       className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-theme-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-theme-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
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
//                           Upload Store Image
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <button
//                 type="button"
//                 onClick={() => navigate("/store-registration")}
//                 className="mt-7 rounded-xl bg-theme-accent px-6 py-3 font-bold text-white transition hover:bg-theme-accent-hover"
//               >
//                 Back to Store Partner
//               </button>
//             </div>
//           ) : (

//             /* -------------------------------- */
//             /* REGISTRATION FORM */
//             /* -------------------------------- */

//             <form
//               noValidate
//               onSubmit={handleSubmit}
//               className="space-y-8 p-5 sm:p-8 lg:p-10"
//             >

//               {/* LOOKUP ERROR */}
//               {lookupError && (
//                 <div
//                   role="alert"
//                   className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
//                 >
//                   {lookupError}

//                   <p className="mt-1">
//                     Check the API base URL, category response
//                     format, and franchise lookup function.
//                   </p>
//                 </div>
//               )}

//               {/* SECTION 1: STORE INFORMATION */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <Store size={20} />
//                   Store & Owner Information
//                 </h2>

//                 <div className="grid gap-5 sm:grid-cols-2">

//                   <Field
//                     label="Store Name"
//                     name="storeName"
//                     value={form.storeName}
//                     onChange={updateField}
//                     error={errors.storeName}
//                     placeholder="Your store name"
//                     required
//                     maxLength={100}
//                   />

//                   <Field
//                     label="Owner Name"
//                     name="ownerName"
//                     value={form.ownerName}
//                     onChange={updateField}
//                     error={errors.ownerName}
//                     placeholder="Owner's full name"
//                     required
//                     maxLength={80}
//                   />

//                   <Field
//                     label="Email Address"
//                     name="email"
//                     type="email"
//                     value={form.email}
//                     onChange={updateField}
//                     error={errors.email}
//                     placeholder="you@example.com"
//                     maxLength={254}
//                   />

//                   <Field
//                     label="Phone Number 1 (Owner Login)"
//                     name="phoneOne"
//                     type="tel"
//                     value={form.phoneOne}
//                     onChange={updateField}
//                     error={errors.phoneOne}
//                     placeholder="9876543210"
//                     required
//                     maxLength={10}
//                   />

//                   <Field
//                     label="Phone Number 2 (Optional)"
//                     name="phoneTwo"
//                     type="tel"
//                     value={form.phoneTwo}
//                     onChange={updateField}
//                     error={errors.phoneTwo}
//                     placeholder="Alternate mobile number"
//                     maxLength={10}
//                   />

//                   {/* CATEGORY DROPDOWN */}
//                   <div>
//                     <label
//                       htmlFor="sectionId"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Store Category *
//                     </label>

//                     <select
//                       id="sectionId"
//                       name="sectionId"
//                       value={form.sectionId}
//                       onChange={updateField}
//                       disabled={
//                         loadingLookups ||
//                         categories.length === 0
//                       }
//                       className={`${inputClass} ${
//                         errors.sectionId ? "border-red-400" : ""
//                       }`}
//                     >
//                       <option value="">
//                         {loadingLookups
//                           ? "Loading categories..."
//                           : "Select category"}
//                       </option>

//                       {categories.map((category) => (
//                         <option
//                           key={getCategoryId(category)}
//                           value={getCategoryId(category)}
//                         >
//                           {getCategoryName(category)}
//                         </option>
//                       ))}
//                     </select>

//                     {errors.sectionId && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.sectionId}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </section>

//               {/* SECTION 2: STORE IMAGE */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <ImagePlus size={20} />
//                   Store Image
//                 </h2>

//                 <div className="rounded-2xl border border-theme-border bg-theme-surface-alt p-4 sm:p-6">

//                   <label
//                     htmlFor="storeImage"
//                     className="mb-2 block text-sm font-bold text-theme-ink"
//                   >
//                     Upload Store Image (Optional)
//                   </label>

//                   <input
//                     id="storeImage"
//                     type="file"
//                     accept="image/*"
//                     onChange={handleStoreImageChange}
//                     className="w-full rounded-xl border border-theme-border bg-white p-3 text-sm"
//                   />

//                   <p className="mt-2 text-xs leading-5 text-theme-ink-muted">
//                     Choose a store photo. Maximum file size: 5 MB.
//                   </p>

//                   {imagePreview && (
//                     <div className="mt-5">
//                       <div className="mb-2 flex items-center justify-between">
//                         <p className="text-sm font-bold text-theme-ink">
//                           Image Preview
//                         </p>

//                         <button
//                           type="button"
//                           onClick={() => {
//                             setStoreImage(null);
//                             setImageUploadError("");
//                             setImageUploadStatus("idle");

//                             const input =
//                               document.getElementById("storeImage");

//                             if (input) input.value = "";
//                           }}
//                           className="inline-flex items-center gap-1 text-xs font-bold text-red-600"
//                         >
//                           <X size={14} />
//                           Remove
//                         </button>
//                       </div>

//                       <img
//                         src={imagePreview}
//                         alt="Store image preview"
//                         className="h-48 w-full rounded-xl border border-theme-border bg-white object-contain sm:w-80"
//                       />

//                       <p className="mt-2 break-all text-xs text-theme-ink-muted">
//                         {storeImage?.name}
//                       </p>
//                     </div>
//                   )}

//                   {imageUploadError && !successStoreId && (
//                     <p className="mt-3 text-sm text-red-600">
//                       {imageUploadError}
//                     </p>
//                   )}
//                 </div>
//               </section>

//               {/* SECTION 3: ADDRESS AND LOCATION */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <MapPin size={20} />
//                   Store Address & Location
//                 </h2>

//                 <div className="grid gap-5">
//                   <div>
//                     <label
//                       htmlFor="address"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Complete Address *
//                     </label>

//                     <textarea
//                       id="address"
//                       name="address"
//                       rows={3}
//                       maxLength={500}
//                       value={form.address}
//                       onChange={updateField}
//                       placeholder="Street, area and town"
//                       className={`${inputClass} ${
//                         errors.address ? "border-red-400" : ""
//                       }`}
//                     />

//                     {errors.address && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.address}
//                       </p>
//                     )}
//                   </div>

//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <Field
//                       label="City / Town"
//                       name="city"
//                       value={form.city}
//                       onChange={updateField}
//                       error={errors.city}
//                       placeholder="City or town"
//                       required
//                     />

//                     <Field
//                       label="Landmark"
//                       name="landmark"
//                       value={form.landmark}
//                       onChange={updateField}
//                       placeholder="Near bus stand"
//                     />
//                   </div>
//                 </div>

//                 {/* GPS LOCATION */}
//                 <div className="mt-5 rounded-2xl border border-theme-border bg-theme-surface-alt p-4 sm:p-6">

//                   <div className="flex flex-wrap items-center justify-between gap-3">
//                     <h3 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                       <Navigation size={19} />
//                       Store GPS Coordinates
//                     </h3>

//                     <button
//                       type="button"
//                       onClick={useMyLocation}
//                       disabled={locationLoading}
//                       className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark hover:bg-theme-surface disabled:opacity-60"
//                     >
//                       {locationLoading ? (
//                         <LoaderCircle
//                           size={15}
//                           className="animate-spin"
//                         />
//                       ) : (
//                         <Navigation size={15} />
//                       )}

//                       {locationLoading
//                         ? "Finding..."
//                         : "Use My Location"}
//                     </button>
//                   </div>

//                   <div className="mt-4 grid gap-4 sm:grid-cols-2">

//                     <div>
//                       <label
//                         htmlFor="latitude"
//                         className="mb-2 block text-sm font-bold text-theme-ink"
//                       >
//                         Latitude
//                       </label>

//                       <input
//                         id="latitude"
//                         type="number"
//                         step="any"
//                         value={coordinates.latitude}
//                         onChange={(event) =>
//                           setCoordinates((previous) => ({
//                             ...previous,
//                             latitude: event.target.value,
//                           }))
//                         }
//                         placeholder="e.g. 14.5260881"
//                         className={inputClass}
//                       />
//                     </div>

//                     <div>
//                       <label
//                         htmlFor="longitude"
//                         className="mb-2 block text-sm font-bold text-theme-ink"
//                       >
//                         Longitude
//                       </label>

//                       <input
//                         id="longitude"
//                         type="number"
//                         step="any"
//                         value={coordinates.longitude}
//                         onChange={(event) =>
//                           setCoordinates((previous) => ({
//                             ...previous,
//                             longitude: event.target.value,
//                           }))
//                         }
//                         placeholder="e.g. 79.9010784"
//                         className={inputClass}
//                       />
//                     </div>
//                   </div>

//                   {/* GOOGLE MAP */}
//                   <div className="mt-4 h-[230px] overflow-hidden rounded-xl border border-theme-border bg-white sm:h-[300px]">
//                     <iframe
//                       key={mapQuery}
//                       title="Store location map"
//                       src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
//                       className="h-full w-full border-0"
//                       loading="lazy"
//                     />
//                   </div>

//                   <p className="mt-3 text-xs leading-5 text-theme-primary-dark">
//                     {coordinates.latitude
//                       ? `Coordinates captured: ${coordinates.latitude}, ${coordinates.longitude}`
//                       : "GPS coordinates are optional in the supplied API example. Use the location button to capture them."}
//                   </p>
//                 </div>
//               </section>

//               {/* SECTION 4: DELIVERY AND BUSINESS */}
//               <section>
//                 <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <FileText size={20} />
//                   Delivery & Business Details
//                 </h2>

//                 <div className="grid gap-5 sm:grid-cols-2">

//                   <Field
//                     label="Delivery Radius (km)"
//                     name="radius"
//                     type="number"
//                     min="0.1"
//                     step="0.1"
//                     value={form.radius}
//                     onChange={updateField}
//                     error={errors.radius}
//                     required
//                   />

//                   <Field
//                     label="Delivery Charge (₹)"
//                     name="dCharge"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.dCharge}
//                     onChange={updateField}
//                     error={errors.dCharge}
//                     required
//                   />

//                   <Field
//                     label="Free Delivery Minimum (₹)"
//                     name="free_delivery_min"
//                     type="number"
//                     min="0"
//                     step="1"
//                     value={form.free_delivery_min}
//                     onChange={updateField}
//                     error={errors.free_delivery_min}
//                     required
//                   />

//                   <Field
//                     label="Estimated Delivery Time"
//                     name="deliveryTime"
//                     value={form.deliveryTime}
//                     onChange={updateField}
//                     error={errors.deliveryTime}
//                     placeholder="20 - 30 mins"
//                     required
//                   />

//                   {/* FRANCHISE DROPDOWN */}
//                   <div>
//                     <label
//                       htmlFor="franchiseId"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Franchise *
//                     </label>

//                     <select
//                       id="franchiseId"
//                       name="franchiseId"
//                       value={form.franchiseId}
//                       onChange={updateField}
//                       disabled={
//                         loadingOwners ||
//                         owners.length === 0
//                       }
//                       className={`${inputClass} ${
//                         errors.franchiseId ? "border-red-400" : ""
//                       }`}
//                     >
//                       <option value="">
//                         {loadingOwners
//                           ? "Loading nearby franchises..."
//                           : "Select franchise"}
//                       </option>

//                       {owners.map((owner) => (
//                         <option
//                           key={getFranchiseId(owner)}
//                           value={getFranchiseId(owner)}
//                         >
//                           {owner.name ||
//                             owner.franchiseName ||
//                             `Franchise ${getFranchiseId(owner)}`}
//                           {owner.city ? ` (${owner.city})` : ""}
//                         </option>
//                       ))}
//                     </select>

//                     {errors.franchiseId && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.franchiseId}
//                       </p>
//                     )}
//                   </div>

//                   {/* EMPLOYEE DROPDOWN */}
//                   {/* <div>
//                     <label
//                       htmlFor="createdBy"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Assigned Employee (Created By) *
//                     </label>

//                     <select
//                       id="createdBy"
//                       name="createdBy"
//                       value={form.createdBy}
//                       onChange={updateField}
//                       disabled={
//                         loadingEmployees ||
//                         employees.length === 0
//                       }
//                       className={`${inputClass} ${
//                         errors.createdBy ? "border-red-400" : ""
//                       }`}
//                     >
//                       <option value="">
//                         {loadingEmployees
//                           ? "Loading employees..."
//                           : employees.length === 0
//                           ? "No employees available"
//                           : "Select employee"}
//                       </option>

//                       {employees.map((employee) => (
//                         <option
//                           key={getEmployeeId(employee)}
//                           value={getEmployeeId(employee)}
//                         >
//                           {getEmployeeName(employee)}
//                         </option>
//                       ))}
//                     </select>

//                     {errors.createdBy && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {errors.createdBy}
//                       </p>
//                     )}

//                     {employeeError && (
//                       <p className="mt-1.5 text-xs text-red-600">
//                         {employeeError}
//                       </p>
//                     )}
//                   </div> */}

//                   <Field
//                     label="GST Number (Optional)"
//                     name="gstNumber"
//                     value={form.gstNumber}
//                     onChange={updateField}
//                     error={errors.gstNumber}
//                     placeholder="15-character GSTIN"
//                     maxLength={15}
//                   />

//                   <Field
//                     label="FSSAI Number (Optional)"
//                     name="fssai"
//                     value={form.fssai}
//                     onChange={updateField}
//                     error={errors.fssai}
//                     placeholder="14-digit license number"
//                     maxLength={14}
//                   />

//                   {/* FOOD TYPE */}
//                   <div>
//                     <label
//                       htmlFor="isVeg"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Store Food Type
//                     </label>

//                     <select
//                       id="isVeg"
//                       name="isVeg"
//                       value={form.isVeg}
//                       onChange={updateField}
//                       className={inputClass}
//                     >
//                       <option value="YES">
//                         Vegetarian (YES)
//                       </option>

//                       <option value="NO">
//                         Non-Vegetarian (NO)
//                       </option>
//                     </select>
//                   </div>

//                   {/* STORE TYPE */}
//                   <div>
//                     <label
//                       htmlFor="storeType"
//                       className="mb-2 block text-sm font-bold"
//                     >
//                       Store Type
//                     </label>

//                     <select
//                       id="storeType"
//                       name="storeType"
//                       value={form.storeType}
//                       onChange={updateField}
//                       className={inputClass}
//                     >
//                       <option value="NEAR_BY">
//                         Nearby (NEAR_BY)
//                       </option>
//                     </select>
//                   </div>
//                 </div>
//               </section>

//               {/* SECTION 5: COMMENTS */}
//               <section>
//                 <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-theme-primary-dark">
//                   <MessageSquare size={20} />
//                   Additional Comments
//                 </h2>

//                 <label
//                   htmlFor="comments"
//                   className="mb-2 block text-sm font-bold"
//                 >
//                   Comments / Special Requirements (Optional)
//                 </label>

//                 <textarea
//                   id="comments"
//                   name="comments"
//                   rows={4}
//                   maxLength={2000}
//                   value={form.comments}
//                   onChange={updateField}
//                   placeholder="Tell us about your store or any special requirements..."
//                   className={inputClass}
//                 />

//                 <div className="mt-1 flex justify-between text-xs text-theme-ink-muted">
//                   <span>
//                     {errors.comments && (
//                       <span className="text-red-600">
//                         {errors.comments}
//                       </span>
//                     )}
//                   </span>

//                   <span>
//                     {form.comments.length}/2000
//                   </span>
//                 </div>

//                 <p className="mt-2 text-xs text-theme-ink-muted">
//                   Comments are kept in this form only;
//                   the supplied Store/update API has no comments field.
//                 </p>
//               </section>

//               {/* FORM MESSAGE */}
//               {message && (
//                 <div
//                   role="alert"
//                   className="rounded-xl border border-theme-border bg-theme-surface-alt p-4 text-sm font-medium text-theme-primary-dark"
//                 >
//                   {message}
//                 </div>
//               )}

//               {/* SUBMIT BUTTONS */}
//               <div className="flex flex-col-reverse gap-3 border-t border-theme-border pt-6 sm:flex-row sm:justify-end">

//                 <button
//                   type="button"
//                   onClick={() => navigate("/store-registration")}
//                   disabled={submitting || imageUploading}
//                   className="rounded-xl border border-theme-border px-6 py-3 text-sm font-bold text-theme-ink-muted transition hover:bg-theme-surface"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={
//                     submitting ||
//                     locationLoading ||
//                     imageUploading ||
//                     loadingLookups ||
//                     loadingOwners ||
//                    // loadingEmployees ||
//                     categories.length === 0 ||
//                     owners.length === 0 
//                     //employees.length === 0
//                   }
//                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {submitting ? (
//                     <>
//                       <LoaderCircle
//                         size={18}
//                         className="animate-spin"
//                       />
//                       {storeImage
//                         ? "Registering & Uploading..."
//                         : "Registering Store..."}
//                     </>
//                   ) : (
//                     <>
//                       <Send size={18} />
//                       Register Store
//                     </>
//                   )}
//                 </button>
//               </div>

//               <p className="text-center text-xs leading-5 text-theme-ink-muted">
//                 Phone Number 1 becomes the store owner's
//                 login username and password when the backend
//                 creates the store account.
//               </p>
//             </form>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }




// import { useCallback, useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Store,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   FileText,
//   ImagePlus,
//   X,
// } from "lucide-react";
// import {
//   MapContainer,
//   Marker,
//   TileLayer,
//   useMap,
//   useMapEvents,
// } from "react-leaflet";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// import { getFranchiseOwners } from "../api/franchiseOwnerApi";

// const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
// const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";

// const DEFAULT_CENTER = [20.5937, 78.9629];

// const markerIcon = L.icon({
//   iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
//   iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
//   shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });

// const initialForm = {
//   storeName: "",
//   ownerName: "",
//   email: "",
//   phoneOne: "",
//   phoneTwo: "",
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
//         {label}{required && " *"}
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
//   const phoneTwo = form.phoneTwo.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2)
//     errors.storeName = "Enter a valid store name.";

//   if (form.ownerName.trim().length < 2)
//     errors.ownerName = "Enter the owner's name.";

//   if (!/^[6-9]\d{9}$/.test(phoneOne))
//     errors.phoneOne = "Enter a valid 10-digit Indian mobile number.";

//   if (phoneTwo && !/^[6-9]\d{9}$/.test(phoneTwo))
//     errors.phoneTwo = "Enter a valid 10-digit Indian mobile number.";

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

//   if (!Number.isFinite(Number(form.radius)) || Number(form.radius) <= 0)
//     errors.radius = "Enter a valid delivery radius.";

//   if (!Number.isFinite(Number(form.dCharge)) || Number(form.dCharge) < 0)
//     errors.dCharge = "Enter a valid delivery charge.";

//   if (
//     !Number.isFinite(Number(form.free_delivery_min)) ||
//     Number(form.free_delivery_min) < 0
//   )
//     errors.free_delivery_min = "Enter a valid free-delivery minimum.";

//   if (!form.deliveryTime.trim())
//     errors.deliveryTime = "Enter the estimated delivery time.";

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

// function RecenterMap({ center }) {
//   const map = useMap();

//   useEffect(() => {
//     if (center) map.flyTo(center, 15, { duration: 0.8 });
//   }, [center, map]);

//   return null;
// }

// function MapClickHandler({ onPick }) {
//   useMapEvents({
//     click(event) {
//       onPick(event.latlng.lat, event.latlng.lng);
//     },
//   });

//   return null;
// }

// async function reverseGeocode(latitude, longitude) {
//   const response = await fetch(
//     `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1`,
//     {
//       headers: { Accept: "application/json" },
//     }
//   );

//   if (!response.ok) throw new Error("Address lookup failed.");

//   return response.json();
// }

// export default function StoreRegistrationForm() {
//   const navigate = useNavigate();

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

//   const [storeImage, setStoreImage] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");

//   const [mapCenter, setMapCenter] = useState(DEFAULT_CENTER);
//   const [addressEdited, setAddressEdited] = useState(false);

//   // Load store categories
//   useEffect(() => {
//     let active = true;

//     (async () => {
//       setLoadingLookups(true);

//       try {
//         if (!API_BASE_URL)
//           throw new Error("VITE_API_BASE_URL is not configured in your .env file.");

//         if (!API_ACCESS_KEY)
//           throw new Error("VITE_API_ACCESS_KEY is missing.");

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

//         if (!response.ok || result?.status === false)
//           throw new Error(
//             result?.message ||
//               `Category lookup failed (${response.status}).`
//           );

//         const list = getListFromResponse(result);

//         if (!list.length)
//           throw new Error("The Category API returned no categories.");

//         if (active) setCategories(list);
//       } catch (error) {
//         if (active)
//           setLookupError(error.message || "Unable to load categories.");
//       } finally {
//         if (active) setLoadingLookups(false);
//       }
//     })();

//     return () => {
//       active = false;
//     };
//   }, []);

//   // Load nearby franchise owners
//   useEffect(() => {
//     if (!coordinates.latitude || !coordinates.longitude)
//       return undefined;

//     let active = true;

//     (async () => {
//       setLoadingOwners(true);

//       try {
//         const result = await getFranchiseOwners(
//           coordinates.latitude,
//           coordinates.longitude
//         );

//         const list = getListFromResponse(result);

//         if (!list.length)
//           throw new Error(
//             "No nearby franchise owners were returned for this location."
//           );

//         if (active) setOwners(list);
//       } catch (error) {
//         if (active) {
//           setOwners([]);
//           setLookupError(
//             error.message || "Unable to load nearby franchise owners."
//           );
//         }
//       } finally {
//         if (active) setLoadingOwners(false);
//       }
//     })();

//     return () => {
//       active = false;
//     };
//   }, [coordinates.latitude, coordinates.longitude]);

//   // Automatically fetch coordinates when the address is entered
//   useEffect(() => {
//     const query = [form.address, form.city].filter(Boolean).join(", ");

//     if (!addressEdited || query.trim().length < 8)
//       return undefined;

//     const controller = new AbortController();

//     const timer = window.setTimeout(async () => {
//       setGeocoding(true);

//       try {
//         const url =
//           `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1&q=${encodeURIComponent(query)}`;

//         const response = await fetch(url, {
//           signal: controller.signal,
//           headers: { Accept: "application/json" },
//         });

//         if (!response.ok)
//           throw new Error("Address search failed.");

//         const results = await response.json();

//         if (results?.[0]) {
//           const place = results[0];

//           const latitude = String(place.lat);
//           const longitude = String(place.lon);

//           setCoordinates({ latitude, longitude });
//           setMapCenter([Number(latitude), Number(longitude)]);

//           const a = place.address || {};

//           setForm((previous) => ({
//             ...previous,
//             city:
//               previous.city ||
//               a.city ||
//               a.town ||
//               a.village ||
//               a.municipality ||
//               a.suburb ||
//               "",
//             landmark:
//               previous.landmark ||
//               a.neighbourhood ||
//               a.suburb ||
//               a.road ||
//               "",
//           }));
//         }
//       } catch (error) {
//         if (error.name !== "AbortError")
//           console.warn("Address geocoding:", error);
//       } finally {
//         setGeocoding(false);
//       }
//     }, 900);

//     return () => {
//       window.clearTimeout(timer);
//       controller.abort();
//     };
//   }, [form.address, form.city, addressEdited]);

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
//     }));

//     setErrors((previous) => ({
//       ...previous,
//       [name]: "",
//     }));

//     if (name === "address" || name === "city")
//       setAddressEdited(true);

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

//   const applyMapLocation = useCallback(async (latitude, longitude) => {
//     const lat = String(latitude);
//     const lng = String(longitude);

//     setCoordinates({ latitude: lat, longitude: lng });
//     setMapCenter([Number(lat), Number(lng)]);
//     setLocationLoading(true);
//     setAddressEdited(false);

//     try {
//       const result = await reverseGeocode(lat, lng);
//       const a = result.address || {};

//       setForm((previous) => ({
//         ...previous,
//         address: result.display_name || previous.address,
//         city:
//           a.city ||
//           a.town ||
//           a.village ||
//           a.municipality ||
//           a.suburb ||
//           previous.city,
//         landmark:
//           a.neighbourhood ||
//           a.suburb ||
//           a.road ||
//           previous.landmark,
//       }));

//       setMessage(
//         "Map location selected. Please verify the address details."
//       );
//     } catch {
//       setMessage(
//         "Coordinates selected. Please enter the address details manually."
//       );
//     } finally {
//       setLocationLoading(false);
//     }
//   }, []);

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage("Location is not supported by your browser.");
//       return;
//     }

//     setLocationLoading(true);
//     setMessage("");

//     navigator.geolocation.getCurrentPosition(
//       ({ coords }) =>
//         applyMapLocation(coords.latitude, coords.longitude),

//       (error) => {
//         setLocationLoading(false);

//         setMessage(
//           error.code === 1
//             ? "Location permission denied. Enter the address manually or select a map point."
//             : "Unable to detect your location. Please try again."
//         );
//       },

//       {
//         enableHighAccuracy: true,
//         timeout: 12000,
//         maximumAge: 60000,
//       }
//     );
//   };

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
//     setImagePreview(URL.createObjectURL(file));
//     setMessage("");
//   };

//   useEffect(() => {
//     return () => {
//       if (imagePreview) URL.revokeObjectURL(imagePreview);
//     };
//   }, [imagePreview]);

//   const mapPosition = useMemo(() => {
//     if (coordinates.latitude && coordinates.longitude)
//       return [
//         Number(coordinates.latitude),
//         Number(coordinates.longitude),
//       ];

//     return mapCenter;
//   }, [coordinates, mapCenter]);

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (submitting || locationLoading || geocoding) return;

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
//       phoneTwo: form.phoneTwo.replace(/\D/g, ""),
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

//       if (!response.ok || result?.status === false)
//         throw new Error(
//           result?.message ||
//             result?.msg ||
//             `Store API request failed (${response.status}).`
//         );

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
//             "The API did not return result.id. The store has not been confirmed as saved. Check sectionId and the API response."
//         );
//       }

//       setSuccessStoreId(String(storeId));
//       setForm(initialForm);
//       setCoordinates({ latitude: "", longitude: "" });
//       setMapCenter(DEFAULT_CENTER);
//       setStoreImage(null);
//       setImagePreview("");
//       setErrors({});

//       window.scrollTo({ top: 0, behavior: "smooth" });
//     } catch (error) {
//       console.error("Store registration API error:", error);

//       setMessage(
//         error.message || "Unable to register the store. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <style>{`
//         .store-registration-fields-scroll {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }

//         .store-registration-fields-scroll::-webkit-scrollbar {
//           display: none;
//           width: 0;
//           height: 0;
//         }

//         @media (min-width: 1024px) {
//           .store-registration-fields-scroll {
//             min-height: 100%;
//           }
//         }
//       `}</style>

//       <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-5 font-sans text-theme-ink sm:px-5 sm:py-8">
//         <div className="mx-auto max-w-8xl">

//           <button
//             type="button"
//             onClick={() => navigate("/store-registration")}
//             className="mb-4 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
//           >
//             <ArrowLeft size={18} />
//             Back to Store Partner
//           </button>

//           <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">

//             <header className="bg-theme-primary px-5 py-5 text-white sm:px-7">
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

//               <p className="mt-2 text-sm text-white/85">
//                 Enter your store details to register directly with the EatProtein store system.
//               </p>
//             </header>

//             {successStoreId ? (
//               <div className="px-5 py-16 text-center sm:px-8">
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
//                 className="p-4 sm:p-6 lg:p-7"
//               >

//                 <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)] lg:gap-7">

//                   {/* LEFT SIDE FORM */}
//                   <div className="store-registration-fields-scroll min-w-0 space-y-6 lg:h-[min(660px,calc(100vh-250px))] lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:pr-3">

//                     {/* STORE AND OWNER INFORMATION */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <Store size={19} />
//                         Store & Owner Information
//                       </h2>

//                       <div className="grid gap-4 sm:grid-cols-3">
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
//                           label="Phone Number 2 (Optional)"
//                           name="phoneTwo"
//                           type="tel"
//                           value={form.phoneTwo}
//                           onChange={updateField}
//                           error={errors.phoneTwo}
//                           placeholder="Alternate mobile number"
//                           maxLength={10}
//                         />
//                       </div>
//                     </section>

//                     {/* CATEGORY AND IMAGE - SIDE BY SIDE */}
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
//                                 setImagePreview("");
//                               }}
//                               aria-label="Remove image"
//                               className="rounded-lg p-2 text-theme-ink-muted hover:bg-white"
//                             >
//                               <X size={16} />
//                             </button>
//                           )}
//                         </div>

//                         <p className="mt-1 text-[10px] text-theme-ink-muted">
//                           Image preview is local only; the current Store/update API payload has no image upload field.
//                         </p>
//                       </section>
//                     </div>

//                     {/* STORE ADDRESS */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <MapPin size={19} />
//                         Store Address & Location
//                       </h2>

//                       <div>
//                         <label
//                           htmlFor="address"
//                           className="mb-1.5 block text-sm font-bold"
//                         >
//                           Complete Address *
//                         </label>

//                         <textarea
//                           id="address"
//                           name="address"
//                           rows={2}
//                           maxLength={500}
//                           value={form.address}
//                           onChange={updateField}
//                           placeholder="Street, area and town"
//                           className={`${inputClass} resize-y ${
//                             errors.address ? "border-red-400" : ""
//                           }`}
//                         />

//                         {errors.address && (
//                           <p className="mt-1 text-xs text-red-600">
//                             {errors.address}
//                           </p>
//                         )}

//                         <p className="mt-1 text-[11px] text-theme-ink-muted">
//                           {geocoding
//                             ? "Finding coordinates from address..."
//                             : "Coordinates are fetched automatically after you finish entering the address."}
//                         </p>
//                       </div>

//                       <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                         <Field
//                           label="City / Town"
//                           name="city"
//                           value={form.city}
//                           onChange={updateField}
//                           error={errors.city}
//                           placeholder="City or town"
//                           required
//                         />

//                         <Field
//                           label="Landmark"
//                           name="landmark"
//                           value={form.landmark}
//                           onChange={updateField}
//                           placeholder="Near bus stand"
//                         />
//                       </div>
//                     </section>

//                     {/* DELIVERY AND BUSINESS DETAILS */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <FileText size={19} />
//                         Delivery & Business Details
//                       </h2>

//                       <div className="grid gap-4 sm:grid-cols-3">

//                         <Field
//                           label="Delivery Radius (km)"
//                           name="radius"
//                           type="number"
//                           min="0.1"
//                           step="0.1"
//                           value={form.radius}
//                           onChange={updateField}
//                           error={errors.radius}
//                           required
//                         />

//                         <Field
//                           label="Delivery Charge (₹)"
//                           name="dCharge"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.dCharge}
//                           onChange={updateField}
//                           error={errors.dCharge}
//                           required
//                         />

//                         <Field
//                           label="Free Delivery Minimum (₹)"
//                           name="free_delivery_min"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.free_delivery_min}
//                           onChange={updateField}
//                           error={errors.free_delivery_min}
//                           required
//                         />

//                         <Field
//                           label="Estimated Delivery Time"
//                           name="deliveryTime"
//                           value={form.deliveryTime}
//                           onChange={updateField}
//                           error={errors.deliveryTime}
//                           placeholder="20 - 30 mins"
//                           required
//                         />

//                         <div>
//                           <label
//                             htmlFor="franchiseId"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Franchise *
//                           </label>

//                           <select
//                             id="franchiseId"
//                             name="franchiseId"
//                             value={form.franchiseId}
//                             onChange={updateField}
//                             disabled={
//                               loadingOwners || owners.length === 0
//                             }
//                             className={inputClass}
//                           >
//                             <option value="">
//                               {loadingOwners
//                                 ? "Loading nearby franchises..."
//                                 : coordinates.latitude
//                                   ? "Select franchise"
//                                   : "Select location on map first"}
//                             </option>

//                             {owners.map((owner) => (
//                               <option
//                                 key={getFranchiseId(owner)}
//                                 value={getFranchiseId(owner)}
//                               >
//                                 {owner.name ||
//                                   owner.franchiseName ||
//                                   `Franchise ${getFranchiseId(owner)}`}
//                                 {owner.city ? ` (${owner.city})` : ""}
//                               </option>
//                             ))}
//                           </select>

//                           {errors.franchiseId && (
//                             <p className="mt-1 text-xs text-red-600">
//                               {errors.franchiseId}
//                             </p>
//                           )}
//                         </div>

//                         {/* Employee selection intentionally disabled.
//                         createdBy remains in the API payload for compatibility.

//                         <Field
//                           label="Assigned Employee ID (createdBy)"
//                           name="createdBy"
//                           type="number"
//                           min="1"
//                           value={form.createdBy}
//                           onChange={updateField}
//                           error={errors.createdBy}
//                           placeholder="Employee ID"
//                           required
//                         />
//                         */}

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

//                         <div>
//                           <label
//                             htmlFor="isVeg"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Store Food Type
//                           </label>

//                           <select
//                             id="isVeg"
//                             name="isVeg"
//                             value={form.isVeg}
//                             onChange={updateField}
//                             className={inputClass}
//                           >
//                             <option value="YES">Vegetarian (YES)</option>
//                             <option value="NO">Non-Vegetarian (NO)</option>
//                           </select>
//                         </div>

//                         <div>
//                           <label
//                             htmlFor="storeType"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Store Type
//                           </label>

//                           <select
//                             id="storeType"
//                             name="storeType"
//                             value={form.storeType}
//                             onChange={updateField}
//                             className={inputClass}
//                           >
//                             <option value="NEAR_BY">
//                               Nearby (NEAR_BY)
//                             </option>
//                           </select>
//                         </div>
//                       </div>
//                     </section>
//                   </div>

//                   {/* RIGHT SIDE MAP */}
//                   <aside className="min-w-0 self-start lg:sticky lg:top-5">
//                     <div className="overflow-hidden rounded-2xl border border-theme-border bg-white shadow-sm">

//                       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme-border px-4 py-3">
//                         <h2 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                           <MapPin size={19} />
//                           Your Location
//                         </h2>

//                         <button
//                           type="button"
//                           onClick={useMyLocation}
//                           disabled={locationLoading}
//                           className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark transition hover:bg-theme-surface disabled:opacity-60"
//                         >
//                           {locationLoading ? (
//                             <LoaderCircle
//                               size={14}
//                               className="animate-spin"
//                             />
//                           ) : (
//                             <Navigation size={14} />
//                           )}

//                           {locationLoading ? "Finding..." : "Use My Location"}
//                         </button>
//                       </div>

//                       <p className="px-4 pt-3 text-xs leading-5 text-theme-ink-muted">
//                         Enter your address or click anywhere on the map to select your store location.
//                       </p>

//                       <div className="h-[280px] w-full sm:h-[360px] lg:h-[440px]">
//                         <MapContainer
//                           center={mapPosition}
//                           zoom={coordinates.latitude ? 15 : 5}
//                           scrollWheelZoom
//                           className="z-0 h-full w-full"
//                         >
//                           <TileLayer
//                             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                           />

//                           <RecenterMap center={mapPosition} />

//                           <MapClickHandler
//                             onPick={applyMapLocation}
//                           />

//                           {coordinates.latitude &&
//                             coordinates.longitude && (
//                               <Marker
//                                 position={mapPosition}
//                                 icon={markerIcon}
//                               />
//                             )}
//                         </MapContainer>
//                       </div>

//                       <div className="bg-theme-surface-alt p-4">
//                         <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
//                           <MapPin size={16} />
//                           Location Details
//                         </h3>

//                         {coordinates.latitude &&
//                         coordinates.longitude ? (
//                           <div className="space-y-1 text-xs text-theme-primary-dark">
//                             <p>
//                               <strong>Latitude:</strong>{" "}
//                               {Number(coordinates.latitude).toFixed(7)}
//                             </p>

//                             <p>
//                               <strong>Longitude:</strong>{" "}
//                               {Number(coordinates.longitude).toFixed(7)}
//                             </p>

//                             <p className="pt-1 text-[11px] text-theme-ink-muted">
//                               Map pin selected. Please verify the address before submitting.
//                             </p>
//                           </div>
//                         ) : (
//                           <p className="text-xs leading-5 text-theme-primary-dark">
//                             Enter your store address or select a point on the map to add location details.
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </aside>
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

//                 {/* BOTTOM INFORMATION LEFT + BUTTONS RIGHT */}
//                 <div className="mt-6 flex flex-col gap-4 border-t border-theme-border pt-5 sm:flex-row sm:items-center sm:justify-between">

//                   {/* LEFT SIDE INFORMATION */}
//                   <p className="text-left text-xs leading-5 text-theme-ink-muted sm:max-w-[55%]">
//                     Phone Number 1 becomes the store owner's login username and password when the backend creates the store account.
//                   </p>

//                   {/* RIGHT SIDE BUTTONS */}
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




// import { useCallback, useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Store,
//   MapPin,
//   Navigation,
//   LoaderCircle,
//   Send,
//   CheckCircle2,
//   FileText,
//   ImagePlus,
//   X,
// } from "lucide-react";
// import {
//   MapContainer,
//   Marker,
//   TileLayer,
//   useMap,
//   useMapEvents,
// } from "react-leaflet";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// import { getFranchiseOwners } from "../api/franchiseOwnerApi";

// const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
// const API_ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY || "";

// const DEFAULT_CENTER = [20.5937, 78.9629];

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
//   phoneTwo: "",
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
//   const phoneTwo = form.phoneTwo.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2)
//     errors.storeName = "Enter a valid store name.";

//   if (form.ownerName.trim().length < 2)
//     errors.ownerName = "Enter the owner's name.";

//   if (!/^[6-9]\d{9}$/.test(phoneOne))
//     errors.phoneOne = "Enter a valid 10-digit Indian mobile number.";

//   if (phoneTwo && !/^[6-9]\d{9}$/.test(phoneTwo))
//     errors.phoneTwo = "Enter a valid 10-digit Indian mobile number.";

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

//   if (!Number.isFinite(Number(form.radius)) || Number(form.radius) <= 0)
//     errors.radius = "Enter a valid delivery radius.";

//   if (!Number.isFinite(Number(form.dCharge)) || Number(form.dCharge) < 0)
//     errors.dCharge = "Enter a valid delivery charge.";

//   if (
//     !Number.isFinite(Number(form.free_delivery_min)) ||
//     Number(form.free_delivery_min) < 0
//   )
//     errors.free_delivery_min = "Enter a valid free-delivery minimum.";

//   if (!form.deliveryTime.trim())
//     errors.deliveryTime = "Enter the estimated delivery time.";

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

// function RecenterMap({ center }) {
//   const map = useMap();

//   useEffect(() => {
//     if (center) map.flyTo(center, 15, { duration: 0.8 });
//   }, [center, map]);

//   return null;
// }

// function MapClickHandler({ onPick }) {
//   useMapEvents({
//     click(event) {
//       onPick(event.latlng.lat, event.latlng.lng);
//     },
//   });

//   return null;
// }

// async function reverseGeocode(latitude, longitude) {
//   const response = await fetch(
//     `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1`,
//     {
//       headers: { Accept: "application/json" },
//     }
//   );

//   if (!response.ok) throw new Error("Address lookup failed.");

//   return response.json();
// }

// // Get city coordinates using OpenStreetMap
// async function geocodeCity(city, signal) {
//   const url =
//     `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1&q=${encodeURIComponent(
//       `${city}, India`
//     )}`;

//   const response = await fetch(url, {
//     signal,
//     headers: { Accept: "application/json" },
//   });

//   if (!response.ok) {
//     throw new Error("Unable to find the city location.");
//   }

//   const results = await response.json();

//   if (!results?.length) {
//     throw new Error(
//       `No location found for ${city}. Please enter a valid city name.`
//     );
//   }

//   return results[0];
// }

// export default function StoreRegistrationForm() {
//   const navigate = useNavigate();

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

//   const [storeImage, setStoreImage] = useState(null);
//   const [imagePreview, setImagePreview] = useState("");

//   const [mapCenter, setMapCenter] = useState(DEFAULT_CENTER);

//   // Tracks the latest city entered by the user.
//   const [cityQuery, setCityQuery] = useState("");

//   // Prevent old city responses from updating the current dropdown.
//   const [cityLookupVersion, setCityLookupVersion] = useState(0);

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

//   // CITY-BASED FRANCHISE OWNER LOOKUP
//   useEffect(() => {
//     const city = cityQuery.trim();

//     if (city.length < 2) {
//       setOwners([]);
//       setLoadingOwners(false);
//       setGeocoding(false);
//       return undefined;
//     }

//     let active = true;
//     const controller = new AbortController();

//     const timer = window.setTimeout(async () => {
//       setGeocoding(true);
//       setLoadingOwners(true);
//       setLookupError("");

//       try {
//         // STEP 1: Get city coordinates
//         const place = await geocodeCity(city, controller.signal);

//         if (!active) return;

//         const latitude = String(place.lat);
//         const longitude = String(place.lon);

//         // STEP 2: Update coordinates and map
//         setCoordinates({
//           latitude,
//           longitude,
//         });

//         setMapCenter([
//           Number(latitude),
//           Number(longitude),
//         ]);

//         // STEP 3: Call existing franchise API
//         const result = await getFranchiseOwners(
//           latitude,
//           longitude
//         );

//         if (!active) return;

//         const list = getListFromResponse(result);

//         // STEP 4: Update dropdown
//         setOwners(list);

//         if (!list.length) {
//           setLookupError(
//             `No nearby franchise owners found for ${city}.`
//           );
//         }
//       } catch (error) {
//         if (!active || error.name === "AbortError") return;

//         console.error("City franchise lookup error:", error);

//         setOwners([]);

//         setLookupError(
//           error.message ||
//             "Unable to load franchise owners for this city."
//         );
//       } finally {
//         if (active) {
//           setGeocoding(false);
//           setLoadingOwners(false);
//         }
//       }
//     }, 800);

//     return () => {
//       active = false;
//       window.clearTimeout(timer);
//       controller.abort();
//     };
//   }, [cityQuery, cityLookupVersion]);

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
//       setCityQuery(value);

//       // Clear previous city's owners and coordinates.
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

//   // Map location selection
//   const applyMapLocation = useCallback(async (latitude, longitude) => {
//     const lat = String(latitude);
//     const lng = String(longitude);

//     setCoordinates({
//       latitude: lat,
//       longitude: lng,
//     });

//     setMapCenter([
//       Number(lat),
//       Number(lng),
//     ]);

//     setLocationLoading(true);
//     setMessage("");

//     try {
//       const result = await reverseGeocode(lat, lng);
//       const a = result.address || {};

//       const detectedCity =
//         a.city ||
//         a.town ||
//         a.village ||
//         a.municipality ||
//         a.suburb ||
//         "";

//       setForm((previous) => ({
//         ...previous,
//         address: result.display_name || previous.address,
//         city: detectedCity || previous.city,
//         landmark:
//           a.neighbourhood ||
//           a.suburb ||
//           a.road ||
//           previous.landmark,
//         franchiseId: "",
//       }));

//       if (detectedCity) {
//         setOwners([]);
//         setCityQuery(detectedCity);
//         setLookupError("");
//         setCityLookupVersion((previous) => previous + 1);
//       }

//       setMessage(
//         "Map location selected. Please verify the address details."
//       );
//     } catch {
//       setMessage(
//         "Coordinates selected. Please enter the address details manually."
//       );
//     } finally {
//       setLocationLoading(false);
//     }
//   }, []);

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage("Location is not supported by your browser.");
//       return;
//     }

//     setLocationLoading(true);
//     setMessage("");

//     navigator.geolocation.getCurrentPosition(
//       ({ coords }) =>
//         applyMapLocation(coords.latitude, coords.longitude),

//       (error) => {
//         setLocationLoading(false);

//         setMessage(
//           error.code === 1
//             ? "Location permission denied. Enter the address manually or select a map point."
//             : "Unable to detect your location. Please try again."
//         );
//       },

//       {
//         enableHighAccuracy: true,
//         timeout: 12000,
//         maximumAge: 60000,
//       }
//     );
//   };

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

//     if (imagePreview) {
//       URL.revokeObjectURL(imagePreview);
//     }

//     setImagePreview(URL.createObjectURL(file));
//     setMessage("");
//   };

//   useEffect(() => {
//     return () => {
//       if (imagePreview) URL.revokeObjectURL(imagePreview);
//     };
//   }, [imagePreview]);

//   const mapPosition = useMemo(() => {
//     if (coordinates.latitude && coordinates.longitude) {
//       return [
//         Number(coordinates.latitude),
//         Number(coordinates.longitude),
//       ];
//     }

//     return mapCenter;
//   }, [coordinates, mapCenter]);

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (submitting || locationLoading || geocoding || loadingOwners) {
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
//       phoneTwo: form.phoneTwo.replace(/\D/g, ""),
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
//             "The API did not return result.id. The store has not been confirmed as saved. Check sectionId and the API response."
//         );
//       }

//       setSuccessStoreId(String(storeId));
//       setForm(initialForm);
//       setCoordinates({
//         latitude: "",
//         longitude: "",
//       });
//       setMapCenter(DEFAULT_CENTER);
//       setCityQuery("");
//       setOwners([]);
//       setStoreImage(null);
//       setImagePreview("");
//       setErrors({});
//       setLookupError("");

//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });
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

//   return (
//     <>
//       <style>{`
//         .store-registration-fields-scroll {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }

//         .store-registration-fields-scroll::-webkit-scrollbar {
//           display: none;
//           width: 0;
//           height: 0;
//         }

//         @media (min-width: 1024px) {
//           .store-registration-fields-scroll {
//             min-height: 100%;
//           }
//         }
//       `}</style>

//       <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-5 font-sans text-theme-ink sm:px-5 sm:py-8">
//         <div className="mx-auto max-w-8xl">

//           <button
//             type="button"
//             onClick={() => navigate("/store-registration")}
//             className="mb-4 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
//           >
//             <ArrowLeft size={18} />
//             Back to Store Partner
//           </button>

//           <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">

//             <header className="bg-theme-primary px-5 py-5 text-white sm:px-7">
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

//               <p className="mt-2 text-sm text-white/85">
//                 Enter your store details to register directly with the EatProtein store system.
//               </p>
//             </header>

//             {successStoreId ? (
//               <div className="px-5 py-16 text-center sm:px-8">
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
//                 className="p-4 sm:p-6 lg:p-7"
//               >

//                 <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)] lg:gap-7">

//                   {/* LEFT SIDE FORM */}
//                   <div className="store-registration-fields-scroll min-w-0 space-y-6 lg:h-[min(660px,calc(100vh-250px))] lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:pr-3">

//                     {/* STORE AND OWNER INFORMATION */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <Store size={19} />
//                         Store & Owner Information
//                       </h2>

//                       <div className="grid gap-4 sm:grid-cols-3">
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
//                           label="Phone Number 2 (Optional)"
//                           name="phoneTwo"
//                           type="tel"
//                           value={form.phoneTwo}
//                           onChange={updateField}
//                           error={errors.phoneTwo}
//                           placeholder="Alternate mobile number"
//                           maxLength={10}
//                         />
//                       </div>
//                     </section>

//                     {/* CATEGORY AND IMAGE - SIDE BY SIDE */}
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
//                                 setImagePreview("");
//                               }}
//                               aria-label="Remove image"
//                               className="rounded-lg p-2 text-theme-ink-muted hover:bg-white"
//                             >
//                               <X size={16} />
//                             </button>
//                           )}
//                         </div>

//                         <p className="mt-1 text-[10px] text-theme-ink-muted">
//                           Image preview is local only; the current Store/update API payload has no image upload field.
//                         </p>
//                       </section>
//                     </div>

//                     {/* STORE ADDRESS */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <MapPin size={19} />
//                         Store Address & Location
//                       </h2>

//                       <div>
//                         <label
//                           htmlFor="address"
//                           className="mb-1.5 block text-sm font-bold"
//                         >
//                           Complete Address *
//                         </label>

//                         <textarea
//                           id="address"
//                           name="address"
//                           rows={2}
//                           maxLength={500}
//                           value={form.address}
//                           onChange={updateField}
//                           placeholder="Street, area and town"
//                           className={`${inputClass} resize-y ${
//                             errors.address ? "border-red-400" : ""
//                           }`}
//                         />

//                         {errors.address && (
//                           <p className="mt-1 text-xs text-red-600">
//                             {errors.address}
//                           </p>
//                         )}

//                         <p className="mt-1 text-[11px] text-theme-ink-muted">
//                           {geocoding
//                             ? "Finding city coordinates..."
//                             : "Enter your city to find its coordinates and nearby franchise owners."}
//                         </p>
//                       </div>

//                       <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                         <Field
//                           label="City / Town"
//                           name="city"
//                           value={form.city}
//                           onChange={updateField}
//                           error={errors.city}
//                           placeholder="Enter city name (e.g. Visakhapatnam)"
//                           required
//                         />

//                         <Field
//                           label="Landmark"
//                           name="landmark"
//                           value={form.landmark}
//                           onChange={updateField}
//                           placeholder="Near bus stand"
//                         />
//                       </div>
//                     </section>

//                     {/* DELIVERY AND BUSINESS DETAILS */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <FileText size={19} />
//                         Delivery & Business Details
//                       </h2>

//                       <div className="grid gap-4 sm:grid-cols-3">

//                         <Field
//                           label="Delivery Radius (km)"
//                           name="radius"
//                           type="number"
//                           min="0.1"
//                           step="0.1"
//                           value={form.radius}
//                           onChange={updateField}
//                           error={errors.radius}
//                           required
//                         />

//                         <Field
//                           label="Delivery Charge (₹)"
//                           name="dCharge"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.dCharge}
//                           onChange={updateField}
//                           error={errors.dCharge}
//                           required
//                         />

//                         <Field
//                           label="Free Delivery Minimum (₹)"
//                           name="free_delivery_min"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.free_delivery_min}
//                           onChange={updateField}
//                           error={errors.free_delivery_min}
//                           required
//                         />

//                         <Field
//                           label="Estimated Delivery Time"
//                           name="deliveryTime"
//                           value={form.deliveryTime}
//                           onChange={updateField}
//                           error={errors.deliveryTime}
//                           placeholder="20 - 30 mins"
//                           required
//                         />

//                         {/* FRANCHISE OWNER DROPDOWN */}
//                         <div>
//                           <label
//                             htmlFor="franchiseId"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Franchise Owner *
//                           </label>

//                           <select
//                             id="franchiseId"
//                             name="franchiseId"
//                             value={form.franchiseId}
//                             onChange={updateField}
//                             disabled={
//                               loadingOwners ||
//                               geocoding ||
//                               !form.city.trim() ||
//                               owners.length === 0
//                             }
//                             className={inputClass}
//                           >
//                             <option value="">
//                               {geocoding
//                                 ? "Finding city coordinates..."
//                                 : loadingOwners
//                                   ? "Loading franchise owners..."
//                                   : !form.city.trim()
//                                     ? "Enter city first"
//                                     : owners.length === 0
//                                       ? "No franchise owners found"
//                                       : "Select franchise owner"}
//                             </option>

//                             {owners.map((owner) => {
//                               const id = getFranchiseId(owner);

//                               return (
//                                 <option key={id} value={id}>
//                                   {owner.name ||
//                                     owner.userName ||
//                                     owner.fullName ||
//                                     owner.franchiseName ||
//                                     `Franchise ${id}`}
//                                 </option>
//                               );
//                             })}
//                           </select>

//                           {loadingOwners && (
//                             <p className="mt-1 text-xs text-theme-primary">
//                               <LoaderCircle
//                                 size={13}
//                                 className="mr-1 inline animate-spin"
//                               />
//                               Finding owners for {form.city}...
//                             </p>
//                           )}

//                           {!loadingOwners && owners.length > 0 && (
//                             <p className="mt-1 text-xs text-green-700">
//                               {owners.length} franchise owner(s) found.
//                             </p>
//                           )}

//                           {errors.franchiseId && (
//                             <p className="mt-1 text-xs text-red-600">
//                               {errors.franchiseId}
//                             </p>
//                           )}

//                           {!loadingOwners && lookupError && (
//                             <p className="mt-1 text-xs text-red-600">
//                               {lookupError}
//                             </p>
//                           )}
//                         </div>

//                         {/* Employee selection intentionally disabled.
//                         createdBy remains in the API payload for compatibility.

//                         <Field
//                           label="Assigned Employee ID (createdBy)"
//                           name="createdBy"
//                           type="number"
//                           min="1"
//                           value={form.createdBy}
//                           onChange={updateField}
//                           error={errors.createdBy}
//                           placeholder="Employee ID"
//                           required
//                         />
//                         */}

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

//                         <div>
//                           <label
//                             htmlFor="isVeg"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Store Food Type
//                           </label>

//                           <select
//                             id="isVeg"
//                             name="isVeg"
//                             value={form.isVeg}
//                             onChange={updateField}
//                             className={inputClass}
//                           >
//                             <option value="YES">Vegetarian (YES)</option>
//                             <option value="NO">Non-Vegetarian (NO)</option>
//                           </select>
//                         </div>

//                         <div>
//                           <label
//                             htmlFor="storeType"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Store Type
//                           </label>

//                           <select
//                             id="storeType"
//                             name="storeType"
//                             value={form.storeType}
//                             onChange={updateField}
//                             className={inputClass}
//                           >
//                             <option value="NEAR_BY">
//                               Nearby (NEAR_BY)
//                             </option>
//                           </select>
//                         </div>
//                       </div>
//                     </section>
//                   </div>

//                   {/* RIGHT SIDE MAP */}
//                   <aside className="min-w-0 self-start lg:sticky lg:top-5">
//                     <div className="overflow-hidden rounded-2xl border border-theme-border bg-white shadow-sm">

//                       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme-border px-4 py-3">
//                         <h2 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                           <MapPin size={19} />
//                           Your Location
//                         </h2>

//                         <button
//                           type="button"
//                           onClick={useMyLocation}
//                           disabled={locationLoading}
//                           className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark transition hover:bg-theme-surface disabled:opacity-60"
//                         >
//                           {locationLoading ? (
//                             <LoaderCircle
//                               size={14}
//                               className="animate-spin"
//                             />
//                           ) : (
//                             <Navigation size={14} />
//                           )}

//                           {locationLoading ? "Finding..." : "Use My Location"}
//                         </button>
//                       </div>

//                       <p className="px-4 pt-3 text-xs leading-5 text-theme-ink-muted">
//                         Enter your city or click anywhere on the map to select your store location.
//                       </p>

//                       <div className="h-[280px] w-full sm:h-[360px] lg:h-[440px]">
//                         <MapContainer
//                           center={mapPosition}
//                           zoom={coordinates.latitude ? 15 : 5}
//                           scrollWheelZoom
//                           className="z-0 h-full w-full"
//                         >
//                           <TileLayer
//                             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                           />

//                           <RecenterMap center={mapPosition} />

//                           <MapClickHandler onPick={applyMapLocation} />

//                           {coordinates.latitude &&
//                             coordinates.longitude && (
//                               <Marker
//                                 position={mapPosition}
//                                 icon={markerIcon}
//                               />
//                             )}
//                         </MapContainer>
//                       </div>

//                       <div className="bg-theme-surface-alt p-4">
//                         <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
//                           <MapPin size={16} />
//                           Location Details
//                         </h3>

//                         {coordinates.latitude &&
//                         coordinates.longitude ? (
//                           <div className="space-y-1 text-xs text-theme-primary-dark">
//                             <p>
//                               <strong>Latitude:</strong>{" "}
//                               {Number(coordinates.latitude).toFixed(7)}
//                             </p>

//                             <p>
//                               <strong>Longitude:</strong>{" "}
//                               {Number(coordinates.longitude).toFixed(7)}
//                             </p>

//                             <p className="pt-1 text-[11px] text-theme-ink-muted">
//                               Map pin selected. Please verify the address before submitting.
//                             </p>
//                           </div>
//                         ) : (
//                           <p className="text-xs leading-5 text-theme-primary-dark">
//                             Enter your city or select a point on the map to add location details.
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </aside>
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

//                 {/* BOTTOM INFORMATION LEFT + BUTTONS RIGHT */}
//                 <div className="mt-6 flex flex-col gap-4 border-t border-theme-border pt-5 sm:flex-row sm:items-center sm:justify-between">

//                   <p className="text-left text-xs leading-5 text-theme-ink-muted sm:max-w-[55%]">
//                     Phone Number 1 becomes the store owner's login username and password when the backend creates the store account.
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
//   FileText,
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
//   phoneTwo: "",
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
//   const phoneTwo = form.phoneTwo.replace(/\D/g, "");

//   if (form.storeName.trim().length < 2)
//     errors.storeName = "Enter a valid store name.";

//   if (form.ownerName.trim().length < 2)
//     errors.ownerName = "Enter the owner's name.";

//   if (!/^[6-9]\d{9}$/.test(phoneOne))
//     errors.phoneOne = "Enter a valid 10-digit Indian mobile number.";

//   if (phoneTwo && !/^[6-9]\d{9}$/.test(phoneTwo))
//     errors.phoneTwo = "Enter a valid 10-digit Indian mobile number.";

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

//   if (!Number.isFinite(Number(form.radius)) || Number(form.radius) <= 0)
//     errors.radius = "Enter a valid delivery radius.";

//   if (!Number.isFinite(Number(form.dCharge)) || Number(form.dCharge) < 0)
//     errors.dCharge = "Enter a valid delivery charge.";

//   if (
//     !Number.isFinite(Number(form.free_delivery_min)) ||
//     Number(form.free_delivery_min) < 0
//   )
//     errors.free_delivery_min = "Enter a valid free-delivery minimum.";

//   if (!form.deliveryTime.trim())
//     errors.deliveryTime = "Enter the estimated delivery time.";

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
//   const getByType = (types, excludeValue = "") => {
//     const normalizedExclude = excludeValue.trim().toLowerCase();
//     for (const type of types) {
//       const match = components.find((item) => {
//         if (!item?.types?.includes(type)) return false;
//         const val =
//           item.long_name ||
//           item.longText ||
//           item.short_name ||
//           item.shortText ||
//           "";
//         return Boolean(val && val.trim().toLowerCase() !== normalizedExclude);
//       });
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

//   const city = getByType([
//     "locality",
//     "postal_town",
//     "administrative_area_level_3",
//     "administrative_area_level_2",
//     "sublocality_level_1",
//     "sublocality",
//     "administrative_area_level_1",
//   ]);

//   const landmark = getByType(
//     [
//       "point_of_interest",
//       "establishment",
//       "premise",
//       "subpremise",
//       "neighborhood",
//       "sublocality_level_3",
//       "sublocality_level_2",
//       "sublocality_level_1",
//       "sublocality",
//       "administrative_area_level_4",
//       "route",
//     ],
//     city
//   );

//   return { city, landmark };
// }

// function extractNominatimAddressParts(addressObj = {}) {
//   const city =
//     addressObj.city ||
//     addressObj.town ||
//     addressObj.village ||
//     addressObj.municipality ||
//     addressObj.state_district ||
//     addressObj.county ||
//     addressObj.suburb ||
//     addressObj.state ||
//     "";

//   const landmarkCandidate =
//     addressObj.amenity ||
//     addressObj.building ||
//     addressObj.neighbourhood ||
//     addressObj.suburb ||
//     addressObj.quarter ||
//     addressObj.hamlet ||
//     addressObj.road ||
//     "";

//   const landmark =
//     landmarkCandidate &&
//     landmarkCandidate.trim().toLowerCase() !== city.trim().toLowerCase()
//       ? landmarkCandidate
//       : "";

//   return { city, landmark };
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
//     async (latitude, longitude, options = {}) => {
//       const latNum = Number(latitude);
//       const lngNum = Number(longitude);
//       if (!Number.isFinite(latNum) || !Number.isFinite(lngNum)) return;

//       const {
//         minZoom = 15,
//         successMessage = "Map location selected. Please verify the address details.",
//         fallbackMessage = "Coordinates selected. Please enter the address details manually.",
//       } = options;

//       const lat = String(latNum);
//       const lng = String(lngNum);

//       setCityDropdownOpen(false);
//       clearCitySuggestions();

//       setCoordinates({
//         latitude: lat,
//         longitude: lng,
//       });

//       moveMapCamera(
//         latNum,
//         lngNum,
//         Math.max(currentZoomRef.current || 0, minZoom)
//       );

//       setLocationLoading(true);
//       setMessage("");

//       let resolvedCity = "";
//       let reverseGeocoded = false;

//       try {
//         let detectedCity = "";
//         let detectedLandmark = "";
//         let resolvedAddress = "";

//         if (useGoogleMaps) {
//           const activeGeocodingLib =
//             geocodingLib ||
//             (await window.google?.maps?.importLibrary?.("geocoding"));

//           if (activeGeocodingLib?.Geocoder) {
//             const geocoder = new activeGeocodingLib.Geocoder();
//             const { results } = await geocoder.geocode({
//               location: { lat: latNum, lng: lngNum },
//             });

//             const primaryResult =
//               results?.find(
//                 (item) =>
//                   item?.formatted_address && !item?.types?.includes("plus_code")
//               ) || results?.[0];

//             const allComponents =
//               results?.flatMap((item) => item?.address_components || []) || [];

//             const parts = extractAddressParts(
//               primaryResult?.address_components?.length
//                 ? [...primaryResult.address_components, ...allComponents]
//                 : allComponents
//             );

//             detectedCity = parts.city;
//             detectedLandmark = parts.landmark;

//             const fallbackAddress = Array.from(
//               new Set(
//                 (primaryResult?.address_components || allComponents)
//                   .map(
//                     (item) =>
//                       item?.long_name ||
//                       item?.longText ||
//                       item?.short_name ||
//                       item?.shortText ||
//                       ""
//                   )
//                   .filter(Boolean)
//               )
//             ).join(", ");
//             resolvedAddress =
//               primaryResult?.formatted_address || fallbackAddress;
//           }
//         } else {
//           const result = await reverseGeocodeNominatim(lat, lng);
//           const parts = extractNominatimAddressParts(result?.address || {});
//           detectedCity = parts.city;
//           detectedLandmark = parts.landmark;
//           resolvedAddress = result?.display_name || "";
//         }

//         resolvedCity = detectedCity;

//         if (resolvedAddress || detectedCity || detectedLandmark) {
//           reverseGeocoded = true;

//           setForm((previous) => ({
//             ...previous,
//             address: resolvedAddress || previous.address,
//             city: detectedCity || previous.city,
//             landmark: detectedLandmark,
//             franchiseId: "",
//           }));

//           setErrors((previous) => ({
//             ...previous,
//             address: resolvedAddress ? "" : previous.address,
//             city: detectedCity ? "" : previous.city,
//             landmark: "",
//             franchiseId: "",
//           }));

//           if (detectedCity) {
//             skipCityGeocodeTargetRef.current = detectedCity;
//             setCityQuery(detectedCity);
//             setCitySearchQuery(detectedCity);
//           }
//         }

//         await fetchOwnersForCoordinates(lat, lng, resolvedCity);

//         setMessage(reverseGeocoded ? successMessage : fallbackMessage);
//       } catch (error) {
//         console.error("Reverse geocode error:", error);
//         await fetchOwnersForCoordinates(lat, lng, resolvedCity);
//         setMessage(fallbackMessage);
//       } finally {
//         setLocationLoading(false);
//       }
//     },
//     [
//       useGoogleMaps,
//       geocodingLib,
//       clearCitySuggestions,
//       moveMapCamera,
//       fetchOwnersForCoordinates,
//     ]
//   );

//   const handleMapClick = useCallback(
//     (event) => {
//       const latLng = event.detail?.latLng;
//       if (!latLng) return;
//       const lat =
//         typeof latLng.lat === "function" ? latLng.lat() : latLng.lat;
//       const lng =
//         typeof latLng.lng === "function" ? latLng.lng() : latLng.lng;
//       if (typeof lat !== "number" || typeof lng !== "number") return;
//       void applyMapLocation(lat, lng);
//     },
//     [applyMapLocation]
//   );

//   const useMyLocation = () => {
//     if (!navigator.geolocation) {
//       setMessage("Location is not supported by your browser.");
//       return;
//     }

//     if (typeof window !== "undefined" && window.isSecureContext === false) {
//       setMessage(
//         "Current location requires a secure (HTTPS) connection. Select a point on the map or enter the address manually."
//       );
//       return;
//     }

//     setLocationLoading(true);
//     setMessage("");

//     const handleSuccess = ({ coords }) => {
//       void applyMapLocation(coords.latitude, coords.longitude, {
//         minZoom: 16,
//         successMessage:
//           "Current location detected. Please verify the address details.",
//         fallbackMessage:
//           "Current coordinates detected. Please enter the address details manually.",
//       });
//     };

//     const handleFinalError = (error) => {
//       setLocationLoading(false);

//       setMessage(
//         error.code === 1
//           ? "Location permission denied. Allow location access in your browser settings or select a map point."
//           : "Unable to detect your current location. Please try again or select a point on the map."
//       );
//     };

//     navigator.geolocation.getCurrentPosition(
//       handleSuccess,
//       (error) => {
//         if (error.code === 2 || error.code === 3) {
//           navigator.geolocation.getCurrentPosition(
//             handleSuccess,
//             handleFinalError,
//             {
//               enableHighAccuracy: false,
//               timeout: 10000,
//               maximumAge: 0,
//             }
//           );
//           return;
//         }

//         handleFinalError(error);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 10000,
//         maximumAge: 0,
//       }
//     );
//   };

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
//       phoneTwo: form.phoneTwo.replace(/\D/g, ""),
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
//       <style>{`
//         .store-registration-fields-scroll {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//         }

//         .store-registration-fields-scroll::-webkit-scrollbar {
//           display: none;
//           width: 0;
//           height: 0;
//         }

//         @media (min-width: 1024px) {
//           .store-registration-fields-scroll {
//             min-height: 100%;
//           }
//         }
//       `}</style>

//       <main className="min-h-screen bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-3 py-5 font-sans text-theme-ink sm:px-5 sm:py-8">
//         <div className="mx-auto max-w-8xl">
//           <button
//             type="button"
//             onClick={() => navigate("/store-registration")}
//             className="mb-4 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-theme-primary-dark transition hover:bg-theme-surface-alt"
//           >
//             <ArrowLeft size={18} />
//             Back to Store Partner
//           </button>

//           <div className="overflow-hidden rounded-3xl border border-theme-border/60 bg-white shadow-xl">
//             <header className="bg-theme-primary px-5 py-5 text-white sm:px-7">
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

//               <p className="mt-2 text-sm text-white/85">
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
//                 className="p-4 sm:p-6 lg:p-7"
//               >
//                 <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)] lg:gap-7">
//                   {/* LEFT SIDE FORM */}
//                   <div className="store-registration-fields-scroll min-w-0 space-y-6 lg:h-[min(660px,calc(100vh-250px))] lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:pr-3">
//                     {/* STORE AND OWNER INFORMATION */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <Store size={19} />
//                         Store & Owner Information
//                       </h2>

//                       <div className="grid gap-4 sm:grid-cols-3">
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
//                           label="Phone Number 2 (Optional)"
//                           name="phoneTwo"
//                           type="tel"
//                           value={form.phoneTwo}
//                           onChange={updateField}
//                           error={errors.phoneTwo}
//                           placeholder="Alternate mobile number"
//                           maxLength={10}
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
//   <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//     <MapPin size={19} />
//     Store Address & Location
//   </h2>

//   {/* CITY AND LANDMARK - TOP */}
//   <div className="grid gap-4 sm:grid-cols-2">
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


//                     {/* DELIVERY AND BUSINESS DETAILS */}
//                     <section>
//                       <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-theme-primary-dark">
//                         <FileText size={19} />
//                         Delivery & Business Details
//                       </h2>

//                       <div className="grid gap-4 sm:grid-cols-3">
//                         <Field
//                           label="Delivery Radius (km)"
//                           name="radius"
//                           type="number"
//                           min="0.1"
//                           step="0.1"
//                           value={form.radius}
//                           onChange={updateField}
//                           error={errors.radius}
//                           required
//                         />

//                         <Field
//                           label="Delivery Charge (₹)"
//                           name="dCharge"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.dCharge}
//                           onChange={updateField}
//                           error={errors.dCharge}
//                           required
//                         />

//                         <Field
//                           label="Free Delivery Minimum (₹)"
//                           name="free_delivery_min"
//                           type="number"
//                           min="0"
//                           step="1"
//                           value={form.free_delivery_min}
//                           onChange={updateField}
//                           error={errors.free_delivery_min}
//                           required
//                         />

//                         <Field
//                           label="Estimated Delivery Time"
//                           name="deliveryTime"
//                           value={form.deliveryTime}
//                           onChange={updateField}
//                           error={errors.deliveryTime}
//                           placeholder="20 - 30 mins"
//                           required
//                         />

//                         {/* FRANCHISE OWNER DROPDOWN */}
//                         <div>
//                           <label
//                             htmlFor="franchiseId"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Franchise Owner *
//                           </label>

//                           <select
//                             id="franchiseId"
//                             name="franchiseId"
//                             value={form.franchiseId}
//                             onChange={updateField}
//                             disabled={
//                               loadingOwners ||
//                               geocoding ||
//                               !form.city.trim() ||
//                               owners.length === 0
//                             }
//                             className={inputClass}
//                           >
//                             <option value="">
//                               {geocoding
//                                 ? "Finding city coordinates..."
//                                 : loadingOwners
//                                   ? "Loading franchise owners..."
//                                   : !form.city.trim()
//                                     ? "Enter city first"
//                                     : owners.length === 0
//                                       ? "No franchise owners found"
//                                       : "Select franchise owner"}
//                             </option>

//                             {owners.map((owner) => {
//                               const id = getFranchiseId(owner);

//                               return (
//                                 <option key={id} value={id}>
//                                   {owner.name ||
//                                     owner.userName ||
//                                     owner.fullName ||
//                                     owner.franchiseName ||
//                                     `Franchise ${id}`}
//                                 </option>
//                               );
//                             })}
//                           </select>

//                           {loadingOwners && (
//                             <p className="mt-1 text-xs text-theme-primary">
//                               <LoaderCircle
//                                 size={13}
//                                 className="mr-1 inline animate-spin"
//                               />
//                               Finding owners for {form.city}...
//                             </p>
//                           )}

//                           {!loadingOwners && owners.length > 0 && (
//                             <p className="mt-1 text-xs text-green-700">
//                               {owners.length} franchise owner(s) found.
//                             </p>
//                           )}

//                           {errors.franchiseId && (
//                             <p className="mt-1 text-xs text-red-600">
//                               {errors.franchiseId}
//                             </p>
//                           )}

//                           {!loadingOwners && lookupError && (
//                             <p className="mt-1 text-xs text-red-600">
//                               {lookupError}
//                             </p>
//                           )}
//                         </div>

//                         {/* Employee selection intentionally disabled.
//                         createdBy remains in the API payload for compatibility. */}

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

//                         <div>
//                           <label
//                             htmlFor="isVeg"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Store Food Type
//                           </label>

//                           <select
//                             id="isVeg"
//                             name="isVeg"
//                             value={form.isVeg}
//                             onChange={updateField}
//                             className={inputClass}
//                           >
//                             <option value="YES">Vegetarian (YES)</option>
//                             <option value="NO">Non-Vegetarian (NO)</option>
//                           </select>
//                         </div>

//                         <div>
//                           <label
//                             htmlFor="storeType"
//                             className="mb-1.5 block text-sm font-bold"
//                           >
//                             Store Type
//                           </label>

//                           <select
//                             id="storeType"
//                             name="storeType"
//                             value={form.storeType}
//                             onChange={updateField}
//                             className={inputClass}
//                           >
//                             <option value="NEAR_BY">
//                               Nearby (NEAR_BY)
//                             </option>
//                           </select>
//                         </div>
//                       </div>
//                     </section>
//                   </div>

//                   {/* RIGHT SIDE MAP */}
//                   <aside className="min-w-0 self-start lg:sticky lg:top-5">
//                     <div className="overflow-hidden rounded-2xl border border-theme-border bg-white shadow-sm">
//                       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme-border px-4 py-3">
//                         <h2 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
//                           <MapPin size={19} />
//                           Your Location
//                         </h2>

//                         <button
//                           type="button"
//                           onClick={useMyLocation}
//                           disabled={locationLoading}
//                           className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark transition hover:bg-theme-surface disabled:opacity-60"
//                         >
//                           {locationLoading ? (
//                             <LoaderCircle
//                               size={14}
//                               className="animate-spin"
//                             />
//                           ) : (
//                             <Navigation size={14} />
//                           )}

//                           {locationLoading ? "Finding..." : "Use My Location"}
//                         </button>
//                       </div>

//                       <p className="px-4 pt-3 text-xs leading-5 text-theme-ink-muted">
//                         Enter your city or click anywhere on the map to
//                         select your store location.
//                       </p>

//                       <div className="h-[280px] w-full sm:h-[360px] lg:h-[440px]">
//                         {useGoogleMaps ? (
//                           <GoogleMap
//                             defaultCenter={DEFAULT_CENTER}
//                             defaultZoom={DEFAULT_ZOOM}
//                             mapId="DEMO_MAP_ID"
//                             gestureHandling="greedy"
//                             clickableIcons={false}
//                             streetViewControl={false}
//                             mapTypeControl={false}
//                             fullscreenControl={true}
//                             draggableCursor="crosshair"
//                             internalUsageAttributionIds={[
//                               "gmp_mcp_codeassist_v1_aistudio",
//                             ]}
//                             onCameraChanged={(ev) => {
//                               if (typeof ev.detail?.zoom === "number") {
//                                 currentZoomRef.current = ev.detail.zoom;
//                               }
//                             }}
//                             onClick={handleMapClick}
//                             className="h-full w-full"
//                             style={{ width: "100%", height: "100%" }}
//                           >
//                             <MapCameraSync
//                               cameraSeq={cameraState.seq}
//                               cameraLat={cameraState.lat}
//                               cameraLng={cameraState.lng}
//                               cameraZoom={cameraState.zoom}
//                               viewportRef={pendingViewportRef}
//                               currentZoomRef={currentZoomRef}
//                             />

//                             {hasValidCoordinates && (
//                               <AdvancedMarker
//                                 position={{
//                                   lat: Number(coordinates.latitude),
//                                   lng: Number(coordinates.longitude),
//                                 }}
//                                 draggable
//                                 onDragEnd={(event) => {
//                                   const lat =
//                                     typeof event.latLng?.lat === "function"
//                                       ? event.latLng.lat()
//                                       : event.latLng?.lat;
//                                   const lng =
//                                     typeof event.latLng?.lng === "function"
//                                       ? event.latLng.lng()
//                                       : event.latLng?.lng;
//                                   if (
//                                     typeof lat === "number" &&
//                                     typeof lng === "number"
//                                   ) {
//                                     void applyMapLocation(lat, lng);
//                                   }
//                                 }}
//                                 title="Selected store location"
//                               >
//                                 <Pin
//                                   background="#006B63"
//                                   borderColor="#004B45"
//                                   glyphColor="#FFFFFF"
//                                 />
//                               </AdvancedMarker>
//                             )}
//                           </GoogleMap>
//                         ) : (
//                           <MapContainer
//                             center={leafletPosition}
//                             zoom={hasValidCoordinates ? 15 : DEFAULT_ZOOM}
//                             scrollWheelZoom
//                             className="z-0 h-full w-full"
//                           >
//                             <TileLayer
//                               attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                             />

//                             <LeafletRecenterMap
//                               cameraSeq={cameraState.seq}
//                               cameraLat={cameraState.lat}
//                               cameraLng={cameraState.lng}
//                               cameraZoom={cameraState.zoom}
//                             />

//                             <LeafletClickHandler onPick={applyMapLocation} />

//                             {hasValidCoordinates && (
//                               <Marker
//                                 position={leafletPosition}
//                                 icon={markerIcon}
//                                 draggable
//                                 eventHandlers={{
//                                   dragend: (event) => {
//                                     const pos = event.target?.getLatLng?.();
//                                     if (
//                                       typeof pos?.lat === "number" &&
//                                       typeof pos?.lng === "number"
//                                     ) {
//                                       void applyMapLocation(pos.lat, pos.lng);
//                                     }
//                                   },
//                                 }}
//                               />
//                             )}
//                           </MapContainer>
//                         )}
//                       </div>

//                       <div className="bg-theme-surface-alt p-4">
//                         <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
//                           <MapPin size={16} />
//                           Location Details
//                         </h3>

//                         {coordinates.latitude &&
//                         coordinates.longitude ? (
//                           <div className="space-y-1 text-xs text-theme-primary-dark">
//                             <p>
//                               <strong>Latitude:</strong>{" "}
//                               {Number(coordinates.latitude).toFixed(7)}
//                             </p>

//                             <p>
//                               <strong>Longitude:</strong>{" "}
//                               {Number(coordinates.longitude).toFixed(7)}
//                             </p>

//                             <p className="pt-1 text-[11px] text-theme-ink-muted">
//                               Map pin selected. Please verify the address
//                               before submitting.
//                             </p>
//                           </div>
//                         ) : (
//                           <p className="text-xs leading-5 text-theme-primary-dark">
//                             Enter your city or select a point on the map
//                             to add location details.
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </aside>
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
//                 <div className="mt-6 flex flex-col gap-4 border-t border-theme-border pt-5 sm:flex-row sm:items-center sm:justify-between">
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

import { API_BASE_URL } from "../api/apiConfig";
import { getFranchiseOwners } from "../api/franchiseOwnerApi";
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
};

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
        }`}
      />

      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}

function getListFromResponse(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.result)) return response.result;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.result?.data)) return response.result.data;
  if (Array.isArray(response?.list)) return response.list;
  return [];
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

  return errors;
}

function extractAddressParts(components = []) {
  const getByType = (types) => {
    for (const type of types) {
      const match = components.find((item) =>
        item?.types?.includes(type)
      );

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

  const city =
    getByType([
      "locality",
      "postal_town",
      "administrative_area_level_3",
      "administrative_area_level_2",
      "sublocality_level_1",
      "sublocality",
    ]) ||
    getByType(["administrative_area_level_1"]);

  const landmark =
    getByType([
      "point_of_interest",
      "establishment",
      "premise",
      "subpremise",
      "neighborhood",
      "sublocality_level_3",
      "sublocality_level_2",
      "sublocality_level_1",
      "route",
    ]);

  return {
    city,
    landmark: landmark.toLowerCase() === city.toLowerCase()
      ? ""
      : landmark,
  };
}

function extractNominatimAddressParts(addressObj = {}) {
  const city =
    addressObj.city ||
    addressObj.town ||
    addressObj.village ||
    addressObj.municipality ||
    addressObj.city_district ||
    addressObj.state_district ||
    addressObj.county ||
    addressObj.suburb ||
    addressObj.state ||
    "";

  const landmark =
    addressObj.amenity ||
    addressObj.building ||
    addressObj.neighbourhood ||
    addressObj.neighborhood ||
    addressObj.quarter ||
    addressObj.suburb ||
    addressObj.hamlet ||
    addressObj.road ||
    "";

  return {
    city,
    landmark:
      landmark.toLowerCase() === city.toLowerCase()
        ? ""
        : landmark,
  };
}

async function reverseGeocodeNominatim(latitude, longitude) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      latitude
    )}&lon=${encodeURIComponent(longitude)}&addressdetails=1`,
    {
      headers: { Accept: "application/json" },
    }
  );

  if (!response.ok) throw new Error("Address lookup failed.");

  return response.json();
}

async function searchLocationsNominatim(query, signal, limit = 6) {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=${limit}&addressdetails=1&countrycodes=in&q=${encodeURIComponent(
    query
  )}`;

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

function useCityAutocompleteSuggestions(inputString, enabled, useGoogleMode) {
  const placesLib = useMapsLibrary("places");

  const sessionTokenRef = useRef(null);
  const lastFetchedKeyRef = useRef(null);
  const requestIdRef = useRef(0);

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

      if (useGoogleMode && placesLib) {
        const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new AutocompleteSessionToken();
        }

        AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: trimmed,
          sessionToken: sessionTokenRef.current,
          region: "in",
          language: "en",
        })
          .then((res) => {
            if (cancelled || activeRequestId !== requestIdRef.current) return;
            completed = true;
            const list = Array.isArray(res?.suggestions) ? res.suggestions : [];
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
            completed = true;
            setSuggestions([]);
            setIsLoading(false);
            setError(err instanceof Error ? err : new Error(String(err)));
            console.error("City autocomplete request failed:", err);
          });
        return;
      }

      searchLocationsNominatim(trimmed, controller.signal, 6)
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

  const [coordinates, setCoordinates] = useState({
    latitude: "",
    longitude: "",
  });

  const [locationLoading, setLocationLoading] = useState(false);
  const [geocoding, setGeocoding] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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
    useGoogleMaps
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

        const response = await fetch(`${API_BASE_URL}/Category/list`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "api-access-key": API_ACCESS_KEY,
          },
        });

        const raw = await response.text();
        let result;

        try {
          result = raw ? JSON.parse(raw) : {};
        } catch {
          throw new Error("Category API returned a non-JSON response.");
        }

        if (!response.ok || result?.status === false) {
          throw new Error(
            result?.message ||
              `Category lookup failed (${response.status}).`
          );
        }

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

  const fetchOwnersForCoordinates = useCallback(
    async (latitude, longitude, cityLabel) => {
      const requestId = ++ownersRequestIdRef.current;
      setLoadingOwners(true);
      setLookupError("");

      try {
        const result = await getFranchiseOwners(latitude, longitude);
        if (requestId !== ownersRequestIdRef.current) return;

        const list = getListFromResponse(result);
        setOwners(list);

        if (!list.length) {
          setLookupError(
            cityLabel
              ? `No nearby franchise owners found for ${cityLabel}.`
              : "No nearby franchise owners found for this location."
          );
        }
      } catch (error) {
        if (requestId !== ownersRequestIdRef.current) return;
        console.error("City franchise lookup error:", error);
        setOwners([]);
        setLookupError(
          error.message ||
            "Unable to load franchise owners for this location."
        );
      } finally {
        if (requestId === ownersRequestIdRef.current) {
          setLoadingOwners(false);
        }
      }
    },
    []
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

        moveMapCamera(Number(latitude), Number(longitude), 15);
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

    if (
      !Number.isFinite(latNum) ||
      !Number.isFinite(lngNum) ||
      latNum < -90 ||
      latNum > 90 ||
      lngNum < -180 ||
      lngNum > 180
    ) {
      return;
    }

    const {
      minZoom = 15,
      successMessage =
        "Location detected successfully. Please verify your address.",
      fallbackMessage =
        "Coordinates detected. Please enter the address manually.",
    } = options;

    const lat = String(latNum);
    const lng = String(lngNum);

    setLocationLoading(true);
    setGeocoding(true);
    setMessage("");
    setLookupError("");

    setCityDropdownOpen(false);
    clearCitySuggestions();

    // Update selected coordinates.
    setCoordinates({
      latitude: lat,
      longitude: lng,
    });

    // Move map to selected location.
    moveMapCamera(
      latNum,
      lngNum,
      Math.max(currentZoomRef.current || 0, minZoom)
    );

    let resolvedAddress = "";
    let resolvedCity = "";
    let resolvedLandmark = "";

    let googleSuccess = false;

    try {
      // =====================================
      // STEP 1: TRY GOOGLE MAPS GEOCODING
      // =====================================

      if (useGoogleMaps) {
        try {
          let activeGeocodingLib = geocodingLib;

          // Load Geocoding library if it is not ready.
          if (
            !activeGeocodingLib &&
            window.google?.maps?.importLibrary
          ) {
            activeGeocodingLib =
              await window.google.maps.importLibrary("geocoding");
          }

          if (activeGeocodingLib?.Geocoder) {
            const geocoder = new activeGeocodingLib.Geocoder();

            const response = await geocoder.geocode({
              location: {
                lat: latNum,
                lng: lngNum,
              },
            });

            const results = response?.results || [];

            // Prefer a complete address instead of plus code.
            const primaryResult =
              results.find(
                (item) =>
                  item.formatted_address &&
                  !item.types?.includes("plus_code")
              ) || results[0];

            if (primaryResult) {
              const allComponents = results.flatMap(
                (item) => item.address_components || []
              );

              const components =
                primaryResult.address_components?.length
                  ? [
                      ...primaryResult.address_components,
                      ...allComponents,
                    ]
                  : allComponents;

              const parts = extractAddressParts(components);

              resolvedCity = parts.city;
              resolvedLandmark = parts.landmark;

              resolvedAddress =
                primaryResult.formatted_address || "";

              googleSuccess = Boolean(resolvedAddress);
            }
          }
        } catch (googleError) {
          console.warn(
            "Google reverse geocoding failed. Trying OpenStreetMap...",
            googleError
          );
        }
      }

      // =====================================
      // STEP 2: FALLBACK TO OPENSTREETMAP
      // =====================================

      if (!googleSuccess || !resolvedAddress) {
        try {
          const osmResult = await reverseGeocodeNominatim(
            latNum,
            lngNum
          );

          if (osmResult) {
            const parts = extractNominatimAddressParts(
              osmResult.address || {}
            );

            // Use OSM values if Google did not return them.
            resolvedCity = resolvedCity || parts.city;
            resolvedLandmark =
              resolvedLandmark || parts.landmark;

            resolvedAddress =
              resolvedAddress || osmResult.display_name || "";
          }
        } catch (osmError) {
          console.error(
            "OpenStreetMap reverse geocoding failed:",
            osmError
          );
        }
      }

      // =====================================
      // STEP 3: UPDATE ALL ADDRESS FIELDS
      // =====================================

      if (resolvedAddress || resolvedCity || resolvedLandmark) {
        // Update the form fields together.
        setForm((previous) => ({
          ...previous,

          address:
            resolvedAddress || previous.address,

          city:
            resolvedCity || previous.city,

          landmark:
            resolvedLandmark || previous.landmark,

          // Reset franchise selection when location changes.
          franchiseId: "",
        }));

        // Keep city autocomplete and franchise lookup synchronized.
        if (resolvedCity) {
          skipCityGeocodeTargetRef.current = resolvedCity;

          setCityQuery(resolvedCity);
          setCitySearchQuery(resolvedCity);
        }

        setErrors((previous) => ({
          ...previous,
          address: resolvedAddress
            ? ""
            : previous.address,
          city: resolvedCity
            ? ""
            : previous.city,
          landmark: "",
          franchiseId: "",
        }));

        setMessage(successMessage);
      } else {
        setMessage(fallbackMessage);
      }

      // =====================================
      // STEP 4: FETCH NEARBY FRANCHISE OWNERS
      // =====================================

      await fetchOwnersForCoordinates(
        lat,
        lng,
        resolvedCity
      );
    } catch (error) {
      console.error("Map location processing error:", error);

      setMessage(
        "Location selected, but address lookup failed. Please enter the address manually."
      );
    } finally {
      setLocationLoading(false);
      setGeocoding(false);
    }
  },
  [
    useGoogleMaps,
    geocodingLib,
    clearCitySuggestions,
    moveMapCamera,
    fetchOwnersForCoordinates,
  ]
);

  const handleMapClick = useCallback(
  (event) => {
    const latLng = event.detail?.latLng;

    if (!latLng) return;

    const lat =
      typeof latLng.lat === "function"
        ? latLng.lat()
        : latLng.lat;

    const lng =
      typeof latLng.lng === "function"
        ? latLng.lng()
        : latLng.lng;

    if (
      typeof lat !== "number" ||
      typeof lng !== "number"
    ) {
      return;
    }

    void applyMapLocation(lat, lng);
  },
  [applyMapLocation]
);

 const useMyLocation = () => {
  if (!navigator.geolocation) {
    setMessage(
      "Location is not supported by your browser."
    );
    return;
  }

  if (!window.isSecureContext) {
    setMessage(
      "Please use HTTPS to access your current location."
    );
    return;
  }

  setLocationLoading(true);
  setMessage("");

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;

      await applyMapLocation(latitude, longitude, {
        minZoom: 16,
        successMessage:
          "Your current location and address were detected successfully.",
        fallbackMessage:
          "Your coordinates were detected, but the address could not be resolved.",
      });
    },

    (error) => {
      setLocationLoading(false);

      if (error.code === 1) {
        setMessage(
          "Location permission denied. Please allow location access in browser settings."
        );
      } else if (error.code === 2) {
        setMessage(
          "Your current location is unavailable. Please try again."
        );
      } else if (error.code === 3) {
        setMessage(
          "Location request timed out. Please try again."
        );
      } else {
        setMessage(
          "Unable to detect your location."
        );
      }
    },

    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
    }
  );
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
        }`}
      />

      {errors.city && (
        <p className="mt-1 text-xs text-red-600">{errors.city}</p>
      )}

      {cityDropdownOpen && citySearchQuery.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-theme-border bg-white shadow-lg">
          {loadingCitySuggestions && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-theme-ink-muted">
              <LoaderCircle size={14} className="animate-spin text-theme-primary" />
              Fetching matching locations...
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
                No matching locations found.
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

          return (
            <option key={id} value={id}>
              {owner.name ||
                owner.userName ||
                owner.fullName ||
                owner.franchiseName ||
                `Franchise ${id}`}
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
      rows={2}
      maxLength={500}
      value={form.address}
      onChange={updateField}
      placeholder="Enter street, area, building and PIN code"
      className={`${inputClass} resize-y ${
        errors.address ? "border-red-400" : ""
      }`}
    />

    {errors.address && (
      <p className="mt-1 text-xs text-red-600">
        {errors.address}
      </p>
    )}

    <p className="mt-1 text-[11px] text-theme-ink-muted">
      {geocoding
        ? "Finding city coordinates..."
        : "Enter your city to find its coordinates and nearby franchise owners."}
    </p>
  </div>
</section>


                  </div>

                  {/* RIGHT SIDE MAP */}
                  <aside className="min-w-0 self-stretch">
                                      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-theme-border bg-white shadow-sm">
                                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-theme-border px-4 py-3">
                                          <h2 className="flex items-center gap-2 font-extrabold text-theme-primary-dark">
                                            <MapPin size={19} />
                                            Your Location
                                          </h2>
                  
                                          <button
                                            type="button"
                                            onClick={useMyLocation}
                                            disabled={locationLoading}
                                            className="inline-flex items-center gap-2 rounded-lg border border-theme-border bg-white px-3 py-2 text-xs font-bold text-theme-primary-dark transition hover:bg-theme-surface disabled:opacity-60"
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
                  
                                        <p className="px-4 pt-3 text-xs leading-5 text-theme-ink-muted">
                                          Enter your city or click anywhere on the map to
                                          select your store location.
                                        </p>
                  
                                        <div className="min-h-[260px] w-full flex-1 sm:min-h-[300px] lg:min-h-0">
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
                  
                                        <div className="bg-theme-surface-alt p-3">
                                          <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-theme-primary-dark">
                                            <MapPin size={16} />
                                            Location Details
                                          </h3>
                  
                                          {coordinates.latitude &&
                                          coordinates.longitude ? (
                                            <div className="space-y-1 text-xs text-theme-primary-dark">
                                              <p>
                                                <strong>Latitude:</strong>{" "}
                                                {Number(coordinates.latitude).toFixed(7)}
                                              </p>
                  
                                              <p>
                                                <strong>Longitude:</strong>{" "}
                                                {Number(coordinates.longitude).toFixed(7)}
                                              </p>
                  
                                              <p className="pt-1 text-[11px] text-theme-ink-muted">
                                                Map pin selected. Please verify the address
                                                before submitting.
                                              </p>
                                            </div>
                                          ) : (
                                            <p className="text-xs leading-5 text-theme-primary-dark">
                                              Enter your city or select a point on the map
                                              to add location details.
                                            </p>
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