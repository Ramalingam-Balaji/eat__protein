// import { useState } from "react";
// import emailjs from "@emailjs/browser";
// import {
//   ArrowRight,
//   Download,
//   MapPin,
//   Store,
//   Headset,
//   ChartNoAxesCombined,
//   Smartphone,
//   Users,
//   Handshake,
//   FileText,
//   CheckCircle2,
//   GraduationCap,
//   Megaphone,
//   Leaf,
//   ShoppingBag,
//   TrendingUp,
//   LoaderCircle,
//   Mail,
//   Phone,
// } from "lucide-react";

// const benefits = [
//   {
//     icon: Users,
//     title: "Growing Demand",
//     description:
//       "More people are looking for healthy, protein-rich food options in their area.",
//     color: "bg-green-100 text-green-700",
//   },
//   {
//     icon: Store,
//     title: "Partner with Local Stores",
//     description:
//       "Work with existing stores in your area. No need to open your own store.",
//     color: "bg-orange-100 text-orange-600",
//   },
//   {
//     icon: ChartNoAxesCombined,
//     title: "Earn from Order Revenue",
//     description:
//       "Get an agreed percentage from eligible orders placed through EatProtein in your area.",
//     color: "bg-blue-100 text-blue-700",
//   },
//   {
//     icon: Headset,
//     title: "Full Support",
//     description:
//       "Get training, onboarding, marketing support and dedicated assistance from our team.",
//     color: "bg-rose-100 text-rose-600",
//   },
// ];

// const advantages = [
//   {
//     icon: MapPin,
//     title: "Area Based Opportunity",
//   },
//   {
//     icon: Store,
//     title: "No Own Store Required",
//   },
//   {
//     icon: Headset,
//     title: "Complete Support",
//   },
//   {
//     icon: ChartNoAxesCombined,
//     title: "Growing Market",
//   },
// ];

// const steps = [
//   {
//     number: "1",
//     icon: FileText,
//     title: "Apply for Partnership",
//     description: "Fill out the inquiry form and share your details.",
//     color: "bg-green-700",
//   },
//   {
//     number: "2",
//     icon: MapPin,
//     title: "Area Evaluation",
//     description: "We review and discuss your preferred area.",
//     color: "bg-orange-600",
//   },
//   {
//     number: "3",
//     icon: Handshake,
//     title: "Agreement & Onboarding",
//     description: "Sign the partnership agreement and get trained.",
//     color: "bg-blue-600",
//   },
//   {
//     number: "4",
//     icon: Store,
//     title: "Connect Local Stores",
//     description: "Help us onboard stores in your area.",
//     color: "bg-green-700",
//   },
//   {
//     number: "5",
//     icon: ChartNoAxesCombined,
//     title: "Drive Orders & Earn",
//     description:
//       "Customers place orders via the app and you earn as per the agreed model.",
//     color: "bg-orange-600",
//   },
// ];

// const responsibilities = [
//   "Manage your assigned city/area.",
//   "Onboard and coordinate with local food stores.",
//   "Promote EatProtein to customers in your area.",
//   "Work with our team on marketing activities.",
//   "Ensure a great customer experience.",
// ];

// const support = [
//   {
//     icon: MapPin,
//     text: "Area allocation based on mutual discussion.",
//     color: "text-green-700 bg-green-50",
//   },
//   {
//     icon: Smartphone,
//     text: "App platform and technology support.",
//     color: "text-green-700 bg-green-50",
//   },
//   {
//     icon: GraduationCap,
//     text: "Training and onboarding support.",
//     color: "text-green-700 bg-green-50",
//   },
//   {
//     icon: Users,
//     text: "Ongoing business support from our team.",
//     color: "text-green-700 bg-green-50",
//   },
//   {
//     icon: Megaphone,
//     text: "Marketing materials and guidance.",
//     color: "text-green-700 bg-green-50",
//   },
//   {
//     icon: ChartNoAxesCombined,
//     text: "Growth opportunities as your area scales.",
//     color: "text-green-700 bg-green-50",
//   },
// ];

// const initialForm = {
//   fullName: "",
//   phone: "",
//   email: "",
//   location: "",
//   investment: "",
//   interest: "",
// };

// function SectionTag({ children }) {
//   return (
//     <span className="inline-flex items-center rounded-full bg-[#e4f5df] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#176b35] sm:text-xs">
//       {children}
//     </span>
//   );
// }

// function SectionHeading({ eyebrow, title, description }) {
//   return (
//     <div className="mb-7 text-center sm:mb-9">
//       {eyebrow && (
//         <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-orange-600 sm:text-xs">
//           {eyebrow}
//         </p>
//       )}

//       <h2 className="text-2xl font-black leading-tight tracking-tight text-[#10251c] sm:text-3xl lg:text-[34px]">
//         {title}
//       </h2>

//       {description && (
//         <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-gray-500 sm:text-sm">
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }

// function FeatureCard({ item }) {
//   const Icon = item.icon;

//   return (
//     <article className="rounded-2xl border border-gray-100 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg sm:p-5">
//       <div
//         className={`mb-3 grid h-10 w-10 place-items-center rounded-xl ${item.color}`}
//       >
//         <Icon size={23} strokeWidth={2.3} />
//       </div>

//       <h3 className="text-sm font-extrabold text-[#14251c] sm:text-base">
//         {item.title}
//       </h3>

//       <p className="mt-2 text-xs leading-[1.65] text-gray-500 sm:text-[13px]">
//         {item.description}
//       </p>
//     </article>
//   );
// }

// export default function Franchise() {
//   const [formData, setFormData] = useState(initialForm);
//   const [status, setStatus] = useState("idle");
//   const [message, setMessage] = useState("");

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));

//     if (status !== "idle") {
//       setStatus("idle");
//       setMessage("");
//     }
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     setStatus("sending");
//     setMessage("");

//     const templateParams = {
//       fullName: formData.fullName.trim(),
//       phone: formData.phone.trim(),
//       email: formData.email.trim(),
//       location: formData.location.trim(),
//       investment: formData.investment || "Not specified",
//       interest: formData.interest.trim() || "Not specified",
//     };

//     try {
//       const response = await emailjs.send(
//         import.meta.env.VITE_EMAILJS_FRANCHISE_SERVICE_ID,
//         import.meta.env.VITE_EMAILJS_FRANCHISE_TEMPLATE_ID,
//         templateParams,
//         {
//           publicKey: import.meta.env.VITE_EMAILJS_FRANCHISE_PUBLIC_KEY,
//         },
//       );

//       if (response.status !== 200) {
//         throw new Error("We couldn't send your inquiry. Please try again.");
//       }

//       setStatus("success");
//       setMessage(
//         "Your franchise inquiry has been submitted successfully. Our support team will review your details and get back to you soon. Please check your email for any follow-up.",
//       );
//       setFormData({ ...initialForm });
//     } catch (error) {
//       console.error("Franchise EmailJS submission failed:", error);
//       setStatus("error");
//       setMessage(
//         "We couldn't send your inquiry right now. Please try again later or contact support@eatprotein.in.",
//       );
//     }
//   };

//   return (
//     <main className="min-h-screen overflow-hidden bg-white font-sans text-[#17231d]">
//       {/* HERO */}
//       <section
//         id="franchise"
//         className="relative overflow-hidden bg-gradient-to-r from-[#f0fae9] via-[#f8fcf4] to-[#edf8e8]"
//       >
//         <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-14">
//           <div className="relative z-10">
//             <SectionTag>Business Opportunity</SectionTag>

//             <h1 className="mt-4 max-w-xl text-[34px] font-black leading-[1.08] tracking-tight text-[#10251c] sm:text-4xl md:text-5xl lg:text-[48px]">
//               Grow a Healthier Community with{" "}
//               <span className="text-[#087b3c]">EatProtein</span>
//             </h1>

//             <p className="mt-4 max-w-lg text-sm leading-6 text-gray-600 sm:text-base">
//               Be a part of a growing movement to make healthy protein foods
//               accessible to more people. Manage your area, connect local stores,
//               and earn through order revenue.
//             </p>

//             <div className="mt-5 flex flex-col gap-3 min-[420px]:flex-row">
//               <a
//                 href="#contact"
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f4510b] px-5 py-3 text-xs font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-700 sm:text-sm"
//               >
//                 Send Franchise Inquiry
//                 <ArrowRight size={16} />
//               </a>

//               {/* <a
//                 href="/assets/eatprotein-franchise-brochure.pdf"
//                 download
//                 className="inline-flex items-center justify-center gap-2 rounded-full border border-green-300 bg-white/90 px-5 py-3 text-xs font-extrabold text-green-800 transition hover:bg-green-50 sm:text-sm"
//               >
//                 <Download size={16} />
//                 Download Franchise Brochure
//               </a> */}
//             </div>

//             <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-3">
//               {advantages.map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <div
//                     key={item.title}
//                     className="flex flex-col items-center text-center sm:items-start sm:text-left"
//                   >
//                     <div className="mb-2 grid h-10 w-10 place-items-center rounded-full bg-white text-[#087b3c] shadow-sm">
//                       <Icon size={22} />
//                     </div>
//                     <p className="max-w-24 text-[10px] font-bold leading-4 text-gray-700 sm:text-[11px]">
//                       {item.title}
//                     </p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Hero illustration */}
//           <div className="relative mx-auto w-full max-w-[610px]">
//             <div className="absolute inset-8 rounded-full bg-green-200/40 blur-3xl" />

//             <img
//               src="/assets/franchise-hero-reference.webp"
//               alt="EatProtein area partnership and local food store illustration"
//               className="relative z-10 mx-auto aspect-[3/2] w-full rounded-2xl object-cover object-center sm:rounded-3xl"
//             />

//             <div className="absolute bottom-3 left-2 z-20 rounded-xl border border-white bg-white/95 px-3 py-2 shadow-lg sm:bottom-5 sm:left-3 sm:px-4 sm:py-3">
//               <p className="text-[10px] font-semibold text-gray-500">
//                 Your Area
//               </p>
//               <p className="text-xs font-black text-green-800 sm:text-sm">
//                 Your Business Opportunity
//               </p>
//             </div>

//             <div className="absolute right-2 top-3 z-20 rounded-xl border border-white bg-white/95 px-3 py-2 shadow-lg sm:right-3 sm:top-5 sm:px-4 sm:py-3">
//               <p className="text-[10px] font-bold text-green-800 sm:text-xs">
//                 Local Stores
//               </p>
//               <p className="text-[10px] text-gray-500">In Your Area</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* WHY BECOME A PARTNER */}
//       <section id="why-us" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
//         <div className="mx-auto max-w-7xl">
//           <SectionHeading
//             eyebrow="Partner with a purpose"
//             title={
//               <>
//                 Why Become an <span className="text-green-700">EatProtein</span>{" "}
//                 Area Partner?
//               </>
//             }
//             description="Help people access healthy protein foods while building a rewarding business opportunity."
//           />

//           <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
//             {benefits.map((item) => (
//               <FeatureCard key={item.title} item={item} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how-it-works" className="px-3 pb-8 sm:px-6 sm:pb-12 lg:px-8">
//         <div className="mx-auto max-w-7xl rounded-[26px] bg-gradient-to-r from-[#eef9e8] to-[#f3fbef] px-4 py-6 sm:px-7 sm:py-8">
//           <SectionTag>How It Works</SectionTag>

//           <h2 className="mt-2 text-2xl font-black tracking-tight text-[#10251c] sm:text-3xl">
//             A Simple and Transparent Model
//           </h2>

//           <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//             From application to earnings — a clear and easy process.
//           </p>

//           <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
//             {steps.map((step, index) => {
//               const Icon = step.icon;

//               return (
//                 <div key={step.number} className="relative">
//                   <div className="flex items-center gap-3">
//                     {/* <span
//                       className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${step.color} text-xs font-black text-white`}
//                     >
//                       {step.number}
//                     </span> */}

//                     <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-green-700 shadow-sm">
//                       <Icon size={24} />
//                     </div>

//                     {index < steps.length - 1 && (
//                       <ArrowRight
//                         size={20}
//                         className="ml-auto hidden text-gray-400 lg:block"
//                       />
//                     )}
//                   </div>

//                   <h3 className="mt-3 text-sm font-extrabold text-gray-900">
//                     {step.title}
//                   </h3>

//                   <p className="mt-1.5 text-xs leading-5 text-gray-500">
//                     {step.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* RESPONSIBILITIES AND SUPPORT */}
//       <section className="px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
//         <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:gap-10">
//           <div>
//             <SectionTag>Your Role as an Area Partner</SectionTag>

//             <h2 className="mt-2 text-2xl font-black tracking-tight text-[#10251c] sm:text-3xl">
//               What You Will Do
//             </h2>

//             <ul className="mt-5 space-y-3">
//               {responsibilities.map((item) => (
//                 <li
//                   key={item}
//                   className="flex items-start gap-2.5 text-xs leading-5 text-gray-600 sm:text-sm"
//                 >
//                   <CheckCircle2
//                     size={18}
//                     className="mt-0.5 shrink-0 fill-green-700 text-white"
//                   />
//                   <span>{item}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="border-t border-gray-100 pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
//             <SectionTag>Our Support to You</SectionTag>

//             <h2 className="mt-2 text-2xl font-black tracking-tight text-[#10251c] sm:text-3xl">
//               What You Get from EatProtein
//             </h2>

//             <div className="mt-5 grid gap-x-4 gap-y-4 sm:grid-cols-2">
//               {support.map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <div key={item.text} className="flex items-center gap-3">
//                     <div
//                       className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${item.color}`}
//                     >
//                       <Icon size={21} />
//                     </div>

//                     <p className="text-xs leading-5 text-gray-600">
//                       {item.text}
//                     </p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* COMMUNITY IMPACT BANNER */}
//       <section className="relative isolate overflow-hidden bg-[#eef9e8]">
//         {/* Background banner image */}
//         <img
//           src="/assets/franchise-community-reference.webp"
//           alt="Healthy food choices, EatProtein app and a happy family"
//           className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
//           loading="lazy"
//         />

//         <div className="mx-auto flex min-h-[120px] max-w-6xl items-end px-5 py-8 sm:px-8 md:min-h-[440px] md:items-center lg:min-h-[480px]">
//           {/* <div className="w-full max-w-md">
//             <SectionTag>Our Impact</SectionTag>

//             <h2 className="mt-3 text-2xl font-black leading-tight text-[#10251c] sm:text-3xl lg:text-4xl">
//               More Healthy Communities With You
//             </h2>

//             <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-gray-800 sm:grid-cols-2 sm:text-[15px] md:grid-cols-1">
//               {[
//                 "Better food choices",
//                 "Increased protein awareness",
//                 "Healthier families",
//                 "Stronger local businesses",
//               ].map((item) => (
//                 <li
//                   key={item}
//                   className="flex items-center gap-2.5 rounded-xl bg-white/90 px-4 py-2.5 font-medium shadow-sm ring-1 ring-green-900/10 backdrop-blur-sm"
//                 >
//                   <CheckCircle2
//                     size={20}
//                     className="shrink-0 fill-green-700 text-white"
//                   />
//                   {item}
//                 </li>
//               ))}
//             </ul>
//           </div> */}
//         </div>
//       </section>

//       {/* FRANCHISE inquiry */}
//       <section
//         id="contact"
//         className="bg-white px-3 py-6 sm:px-6 sm:py-10 lg:px-8"
//       >
//         <div className="mx-auto max-w-7xl rounded-[24px] bg-gradient-to-r from-[#edf8e7] to-[#f6fbf2] p-4 sm:p-6 lg:p-8">
//           <div className="grid items-start gap-6 lg:grid-cols-[0.75fr_1.55fr] lg:gap-8">
//             <div className="lg:sticky lg:top-8">
//               <SectionTag>Get Started</SectionTag>

//               <h2 className="mt-3 text-3xl font-black leading-[1.08] tracking-tight text-[#10251c] sm:text-4xl lg:text-[42px]">
//                 Send Your{" "}
//                 <span className="text-green-700">Franchise Inquiry</span>
//               </h2>

//               <p className="mt-3 max-w-sm text-xs leading-6 text-gray-600 sm:text-sm">
//                 Take the first step towards building a healthier community with
//                 EatProtein. Our team will get in touch with you shortly.
//               </p>

//               <div className="mt-5 space-y-3 text-xs text-gray-600">
//                 <a
//                   href="tel:+919440701380"
//                   className="flex items-center gap-2 hover:text-green-800"
//                 >
//                   <Phone size={16} className="text-green-700" />
//                   +91 9440701380
//                 </a>

//                 <a
//                   href="mailto:support@eatprotein.in"
//                   className="flex items-center gap-2 hover:text-green-800"
//                 >
//                   <Mail size={16} className="text-green-700" />
//                   support@eatprotein.in
//                 </a>
//               </div>
//             </div>

//             <div className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm sm:p-6">
//               {status === "success" ? (
//                 <div
//                   role="status"
//                   aria-live="polite"
//                   className="flex min-h-[300px] flex-col items-center justify-center text-center"
//                 >
//                   <div className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-700">
//                     <CheckCircle2 size={36} />
//                   </div>

//                   <h3 className="mt-4 text-xl font-black text-green-800">
//                     Thank You for Your Interest!
//                   </h3>

//                   <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
//                     {message}
//                   </p>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       setStatus("idle");
//                       setMessage("");
//                     }}
//                     className="mt-5 rounded-full border border-green-200 px-5 py-2 text-sm font-bold text-green-800 transition hover:bg-green-50"
//                   >
//                     Send Another Inquiry
//                   </button>
//                 </div>
//               ) : (
//                 <>
//                   <h3 className="text-lg font-black text-[#153b25] sm:text-xl">
//                     Franchise Inquiry
//                   </h3>

//                   <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//                     Share your details and our team will contact you.
//                   </p>

//                   <form onSubmit={handleSubmit} className="mt-5 space-y-4">
//                     <div className="grid gap-4 sm:grid-cols-2">
//                       <div>
//                         <label
//                           htmlFor="fullName"
//                           className="mb-1.5 block text-[11px] font-bold text-gray-700"
//                         >
//                           Full Name <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           id="fullName"
//                           name="fullName"
//                           value={formData.fullName}
//                           onChange={handleChange}
//                           placeholder="Enter your full name"
//                           autoComplete="name"
//                           maxLength={100}
//                           required
//                           className="w-full rounded-lg border border-gray-200 bg-[#fbfcfb] px-3 py-3 text-xs outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
//                         />
//                       </div>

//                       <div>
//                         <label
//                           htmlFor="phone"
//                           className="mb-1.5 block text-[11px] font-bold text-gray-700"
//                         >
//                           Phone Number <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           id="phone"
//                           name="phone"
//                           type="tel"
//                           inputMode="numeric"
//                           value={formData.phone}
//                           onChange={handleChange}
//                           placeholder="Enter 10-digit mobile number"
//                           autoComplete="tel"
//                           pattern="[6-9][0-9]{9}"
//                           title="Enter a valid 10-digit Indian mobile number"
//                           maxLength={10}
//                           required
//                           className="w-full rounded-lg border border-gray-200 bg-[#fbfcfb] px-3 py-3 text-xs outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
//                         />
//                       </div>

//                       <div>
//                         <label
//                           htmlFor="email"
//                           className="mb-1.5 block text-[11px] font-bold text-gray-700"
//                         >
//                           Email Address <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           id="email"
//                           name="email"
//                           type="email"
//                           value={formData.email}
//                           onChange={handleChange}
//                           placeholder="Enter your email address"
//                           autoComplete="email"
//                           maxLength={254}
//                           required
//                           className="w-full rounded-lg border border-gray-200 bg-[#fbfcfb] px-3 py-3 text-xs outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
//                         />
//                       </div>

//                       <div>
//                         <label
//                           htmlFor="location"
//                           className="mb-1.5 block text-[11px] font-bold text-gray-700"
//                         >
//                           Preferred City / Area{" "}
//                           <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           id="location"
//                           name="location"
//                           value={formData.location}
//                           onChange={handleChange}
//                           placeholder="Select city / area"
//                           autoComplete="address-level2"
//                           maxLength={150}
//                           required
//                           className="w-full rounded-lg border border-gray-200 bg-[#fbfcfb] px-3 py-3 text-xs outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
//                         />
//                       </div>

//                       <div>
//                         <label
//                           htmlFor="investment"
//                           className="mb-1.5 block text-[11px] font-bold text-gray-700"
//                         >
//                           Approximate Investment Budget (Optional)
//                         </label>
//                         <select
//                           id="investment"
//                           name="investment"
//                           value={formData.investment}
//                           onChange={handleChange}
//                           className="w-full rounded-lg border border-gray-200 bg-[#fbfcfb] px-3 py-3 text-xs text-gray-600 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
//                         >
//                           <option value="">Select your budget range</option>
//                           <option value="Below ₹5 Lakhs">Below ₹5 Lakhs</option>
//                           <option value="₹5–10 Lakhs">₹5–10 Lakhs</option>
//                           <option value="₹10–20 Lakhs">₹10–20 Lakhs</option>
//                           <option value="Above ₹20 Lakhs">
//                             Above ₹20 Lakhs
//                           </option>
//                           <option value="Need guidance">Need guidance</option>
//                         </select>
//                       </div>

//                       <div>
//                         <label
//                           htmlFor="interest"
//                           className="mb-1.5 block text-[11px] font-bold text-gray-700"
//                         >
//                           Tell Us About Your Interest (Optional)
//                         </label>
//                         <input
//                           id="interest"
//                           name="interest"
//                           value={formData.interest}
//                           onChange={handleChange}
//                           placeholder="e.g. I want to know more about area partnership"
//                           maxLength={1000}
//                           className="w-full rounded-lg border border-gray-200 bg-[#fbfcfb] px-3 py-3 text-xs outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100"
//                         />
//                       </div>
//                     </div>

//                     {status === "error" && (
//                       <p
//                         role="alert"
//                         className="rounded-lg bg-red-50 px-3 py-2 text-xs leading-5 text-red-700"
//                       >
//                         {message}
//                       </p>
//                     )}

//                     <button
//                       type="submit"
//                       disabled={status === "sending"}
//                       className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#087b3c] to-[#006b32] px-5 py-3.5 text-xs font-extrabold text-white shadow-md transition hover:from-green-800 hover:to-green-900 disabled:cursor-not-allowed disabled:opacity-70 sm:text-sm"
//                     >
//                       {status === "sending" ? (
//                         <>
//                           <LoaderCircle size={17} className="animate-spin" />
//                           Sending Inquiry...
//                         </>
//                       ) : (
//                         <>
//                           Submit Inquiry
//                           <ArrowRight size={17} />
//                         </>
//                       )}
//                     </button>

//                     <p className="text-center text-[10px] leading-5 text-gray-400">
//                       Your details will be submitted securely for follow-up
//                       about your EatProtein franchise inquiry.
//                     </p>
//                   </form>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  MapPin,
  Store,
  Headset,
  ChartNoAxesCombined,
  Smartphone,
  Users,
  Handshake,
  FileText,
  CheckCircle2,
  GraduationCap,
  Megaphone,
  LoaderCircle,
  Mail,
  Phone,
} from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Growing Demand",
    description:
      "More people are looking for healthy, protein-rich food options in their area.",
    color: "bg-theme-surface-alt text-theme-primary",
  },
  {
    icon: Store,
    title: "Partner with Local Stores",
    description:
      "Work with existing stores in your area. No need to open your own store.",
    color: "bg-theme-accent-soft text-theme-accent",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Earn from Order Revenue",
    description:
      "Get an agreed percentage from eligible orders placed through EatProtein in your area.",
    color: "bg-theme-sparkle-soft text-theme-primary",
  },
  {
    icon: Headset,
    title: "Full Support",
    description:
      "Get training, onboarding, marketing support and dedicated assistance from our team.",
    color: "bg-theme-surface text-theme-primary",
  },
];

const advantages = [
  { icon: MapPin, title: "Area Based Opportunity" },
  { icon: Store, title: "No Own Store Required" },
  { icon: Headset, title: "Complete Support" },
  { icon: ChartNoAxesCombined, title: "Growing Market" },
];

const steps = [
  {
    number: "1",
    icon: FileText,
    title: "Apply for Partnership",
    description: "Fill out the inquiry form and share your details.",
    color: "bg-theme-primary",
  },
  {
    number: "2",
    icon: MapPin,
    title: "Area Evaluation",
    description: "We review and discuss your preferred area.",
    color: "bg-theme-accent",
  },
  {
    number: "3",
    icon: Handshake,
    title: "Agreement & Onboarding",
    description: "Sign the partnership agreement and get trained.",
    color: "bg-theme-sparkle",
  },
  {
    number: "4",
    icon: Store,
    title: "Connect Local Stores",
    description: "Help us onboard stores in your area.",
    color: "bg-theme-primary",
  },
  {
    number: "5",
    icon: ChartNoAxesCombined,
    title: "Drive Orders & Earn",
    description:
      "Customers place orders via the app and you earn as per the agreed model.",
    color: "bg-theme-accent",
  },
];

const responsibilities = [
  "Manage your assigned city/area.",
  "Onboard and coordinate with local food stores.",
  "Promote EatProtein to customers in your area.",
  "Work with our team on marketing activities.",
  "Ensure a great customer experience.",
];

const support = [
  {
    icon: MapPin,
    text: "Area allocation based on mutual discussion.",
    color: "text-theme-primary bg-theme-surface-alt",
  },
  {
    icon: Smartphone,
    text: "App platform and technology support.",
    color: "text-theme-primary bg-theme-surface-alt",
  },
  {
    icon: GraduationCap,
    text: "Training and onboarding support.",
    color: "text-theme-primary bg-theme-surface-alt",
  },
  {
    icon: Users,
    text: "Ongoing business support from our team.",
    color: "text-theme-primary bg-theme-surface-alt",
  },
  {
    icon: Megaphone,
    text: "Marketing materials and guidance.",
    color: "text-theme-primary bg-theme-surface-alt",
  },
  {
    icon: ChartNoAxesCombined,
    text: "Growth opportunities as your area scales.",
    color: "text-theme-primary bg-theme-surface-alt",
  },
];

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  location: "",
  investment: "",
  interest: "",
};

const allowedInvestments = [
  "",
  "Below ₹5 Lakhs",
  "₹5–10 Lakhs",
  "₹10–20 Lakhs",
  "Above ₹20 Lakhs",
  "Need guidance",
];

function SectionTag({ children, className = "" }) {
  return (
    <span
      className={`inline-flex w-fit items-center justify-center rounded-full border border-theme-border/70 bg-theme-surface-alt px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-theme-primary sm:text-xs ${className}`}
    >
      {children}
    </span>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7 text-center sm:mb-9">
      {eyebrow && (
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-theme-accent sm:text-xs">
          {eyebrow}
        </p>
      )}

      <h2 className="text-[28px] font-bold leading-tight tracking-tight text-theme-ink sm:text-[36px]">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-2 max-w-2xl text-sm font-medium leading-6 text-theme-ink-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function FeatureCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="rounded-2xl border border-theme-border/60 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-theme-border-strong hover:shadow-lg sm:p-6">
      <div
        className={`mb-3 grid h-11 w-11 place-items-center rounded-xl ${item.color}`}
      >
        <Icon size={23} strokeWidth={2.2} />
      </div>

      <h3 className="text-base font-bold text-theme-ink sm:text-lg">
        {item.title}
      </h3>

      <p className="mt-2 text-xs font-medium leading-[1.65] text-theme-ink-muted sm:text-sm">
        {item.description}
      </p>
    </article>
  );
}

function FieldError({ id, children }) {
  if (!children) return null;

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs leading-4 text-red-600">
      {children}
    </p>
  );
}

export default function Franchise() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const validateField = (name, rawValue) => {
    const value = rawValue.trim();

    switch (name) {
      case "fullName":
        if (!value) return "Full name is required.";
        if (value.length < 3)
          return "Full name must contain at least 3 characters.";
        if (value.length > 100)
          return "Full name cannot exceed 100 characters.";
        if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(value))
          return "Use letters, spaces, apostrophes, periods, or hyphens only.";
        return "";

      case "phone":
        if (!value) return "Phone number is required.";
        if (!/^[6-9]\d{9}$/.test(value))
          return "Enter a valid 10-digit Indian mobile number starting with 6–9.";
        return "";

      case "email": {
        if (!value) return "Email address is required.";
        if (value.length > 254)
          return "Email address cannot exceed 254 characters.";
        if (/\s/.test(value)) return "Email address cannot contain spaces.";
        if (/[A-Z]/.test(value))
          return "Email address must be in lowercase letters only.";

        const invalidEmail =
          "Enter a valid email address, for example name@example.com.";
        const parts = value.split("@");
        if (parts.length !== 2) return invalidEmail;

        const [local, domain] = parts;

        // Local part: allowed characters, max 64 chars, no leading/trailing/consecutive dots.
        if (
          !local ||
          local.length > 64 ||
          !/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(
            local,
          )
        )
          return invalidEmail;

        // Domain: dot-separated labels (letters, digits, hyphens; no leading/trailing hyphen),
        // ending in an alphabetic TLD of at least 2 letters.
        const labels = domain.split(".");
        if (
          labels.length < 2 ||
          !labels.every((label) =>
            /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label),
          ) ||
          !/^[a-z]{2,}$/.test(labels[labels.length - 1])
        )
          return invalidEmail;

        return "";
      }

      case "location":
        if (!value) return "Preferred city or area is required.";
        if (value.length < 2)
          return "City or area must contain at least 2 characters.";
        if (value.length > 150)
          return "City or area cannot exceed 150 characters.";
        if (!/^[\p{L}\p{N}\s,.'()/-]+$/u.test(value))
          return "Enter a valid city or area.";
        return "";

      case "investment":
        if (!allowedInvestments.includes(rawValue))
          return "Please select a valid investment budget.";
        return "";

      case "interest":
        if (rawValue.length > 1000)
          return "Interest details cannot exceed 1000 characters.";
        return "";

      default:
        return "";
    }
  };

  const validateForm = () => {
    const newErrors = {};

    Object.keys(initialForm).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    // Restrict the phone field to numeric digits only; keep email lowercase.
    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : name === "email"
          ? value.toLowerCase()
          : value;

    setFormData((previous) => ({
      ...previous,
      [name]: updatedValue,
    }));

    // Clear the field's error when the corrected value becomes valid.
    setErrors((previous) => {
      const next = { ...previous };
      const error = validateField(name, updatedValue);

      if (error) {
        next[name] = error;
      } else {
        delete next[name];
      }

      return next;
    });

    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const error = validateField(name, value);

    setErrors((previous) => {
      const next = { ...previous };

      if (error) {
        next[name] = error;
      } else {
        delete next[name];
      }

      return next;
    });
  };

  const fieldClass = (name) =>
    `w-full rounded-xl border ${
      errors[name] ? "border-red-500 bg-red-50" : "border-theme-border bg-white"
    } px-3.5 py-3 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:bg-white focus:ring-2 ${
      errors[name] ? "focus:ring-red-100" : "focus:ring-theme-surface-alt"
    }`;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === "sending") return;

    if (!validateForm()) {
      setStatus("idle");
      setMessage("");

      // Focus the first invalid field.
      const firstInvalidField = Object.keys(initialForm).find((field) =>
        validateField(field, formData[field]),
      );

      if (firstInvalidField) {
        document.getElementById(firstInvalidField)?.focus();
      }

      return;
    }

    setStatus("sending");
    setMessage("");

    const templateParams = {
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      location: formData.location.trim(),
      investment: formData.investment || "Not specified",
      interest: formData.interest.trim() || "Not specified",
    };

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_FRANCHISE_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_FRANCHISE_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_FRANCHISE_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing.");
      }

      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        { publicKey },
      );

      if (response.status !== 200) {
        throw new Error("EmailJS could not send the inquiry.");
      }

      setStatus("success");
      setMessage(
        "Your franchise inquiry has been submitted successfully. Our support team will review your details and get back to you soon.",
      );
      setFormData({ ...initialForm });
      setErrors({});
    } catch (error) {
      console.error("Franchise EmailJS submission failed:", error);
      setStatus("error");
      setMessage(
        "We couldn't send your inquiry right now. Please try again later or contact support@eatprotein.in.",
      );
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white font-sans text-theme-ink">
      {/* HERO */}
      <section
        id="franchise"
        className="relative overflow-hidden bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-14">
          <div className="relative z-10">
            <SectionTag>Business Opportunity</SectionTag>

            <h1 className="mt-4 max-w-xl text-[40px] font-extrabold leading-[1.08] tracking-tight text-theme-ink sm:text-[48px] lg:text-[52px]">
              Grow a Healthier Community with{" "}
              <span className="text-theme-primary">EatProtein</span>
            </h1>

            <p className="mt-4 max-w-lg text-base font-medium leading-7 text-theme-ink-muted sm:text-lg">
              Be a part of a growing movement to make healthy protein foods
              accessible to more people. Manage your area, connect local stores,
              and earn through order revenue.
            </p>

            <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-theme-accent-hover sm:text-base"
              >
                Send Franchise Inquiry
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-3">
              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex flex-col items-center text-center sm:items-start sm:text-left"
                  >
                    <div className="mb-2 grid h-10 w-10 place-items-center rounded-xl border border-theme-border/60 bg-white text-theme-primary shadow-sm">
                      <Icon size={21} />
                    </div>
                    <p className="max-w-24 text-xs font-bold leading-4 text-theme-ink">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[610px]">
            <div className="absolute inset-8 rounded-full bg-theme-primary/15 blur-3xl" />

            <img
              src="/assets/franchise-hero-reference.webp"
              alt="EatProtein area partnership and local food store illustration"
              className="relative z-10 mx-auto aspect-[3/2] w-full rounded-2xl object-cover object-center sm:rounded-3xl"
            />

            <div className="absolute bottom-3 left-2 z-20 rounded-2xl border border-theme-border/60 bg-white/95 px-3.5 py-2.5 shadow-lg sm:bottom-5 sm:left-3 sm:px-4 sm:py-3">
              <p className="text-[11px] font-semibold text-theme-ink-muted">
                Your Area
              </p>
              <p className="text-xs font-bold text-theme-primary sm:text-sm">
                Your Business Opportunity
              </p>
            </div>

            <div className="absolute right-2 top-3 z-20 rounded-2xl border border-theme-border/60 bg-white/95 px-3.5 py-2.5 shadow-lg sm:right-3 sm:top-5 sm:px-4 sm:py-3">
              <p className="text-[11px] font-bold text-theme-primary sm:text-xs">
                Local Stores
              </p>
              <p className="text-[11px] font-medium text-theme-ink-muted">In Your Area</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY BECOME A PARTNER */}
      <section id="why-us" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Partner with a purpose"
            title={
              <>
                Why Become an <span className="text-theme-primary">EatProtein</span>{" "}
                Area Partner?
              </>
            }
            description="Help people access healthy protein foods while building a rewarding business opportunity."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <FeatureCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-3 pb-8 sm:px-6 sm:pb-12 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-theme-border/60 bg-theme-surface px-5 py-7 sm:px-8 sm:py-9">
          <SectionTag>How It Works</SectionTag>

          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-theme-ink sm:text-[34px]">
            A Simple and Transparent Model
          </h2>

          <p className="mt-1.5 text-sm font-medium text-theme-ink-muted sm:text-base">
            From application to earnings — a clear and easy process.
          </p>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-theme-border/60 bg-white text-theme-primary shadow-sm">
                      <Icon size={24} />
                    </div>

                    {index < steps.length - 1 && (
                      <ArrowRight
                        size={20}
                        className="ml-auto hidden text-theme-ink-muted/60 lg:block"
                      />
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-bold text-theme-ink">
                    {step.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium leading-5 text-theme-ink-muted sm:text-sm">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESPONSIBILITIES AND SUPPORT */}
      <section className="px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <SectionTag>Your Role as an Area Partner</SectionTag>

            <h2 className="mt-3 text-[28px] font-bold tracking-tight text-theme-ink sm:text-[32px]">
              What You Will Do
            </h2>

            <ul className="mt-5 space-y-3">
              {responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium leading-6 text-theme-ink-muted sm:text-base"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 fill-theme-sparkle text-white"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-theme-border/60 pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <SectionTag>Our Support to You</SectionTag>

            <h2 className="mt-3 text-[28px] font-bold tracking-tight text-theme-ink sm:text-[32px]">
              What You Get from EatProtein
            </h2>

            <div className="mt-5 grid gap-x-4 gap-y-4 sm:grid-cols-2">
              {support.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.text} className="flex items-center gap-3">
                    <div
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${item.color}`}
                    >
                      <Icon size={20} />
                    </div>

                    <p className="text-xs font-medium leading-5 text-theme-ink-muted sm:text-sm">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY IMPACT BANNER */}
      <section className="relative isolate overflow-hidden bg-theme-surface-alt">
        <img
          src="/assets/franchise-community-reference.webp"
          alt="Healthy food choices, EatProtein app and a happy family"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
          loading="lazy"
        />

        <div className="mx-auto flex min-h-[120px] max-w-6xl items-end px-5 py-8 sm:px-8 md:min-h-[440px] md:items-center lg:min-h-[400px]" />
      </section>

      {/* FRANCHISE inquiry */}
     
{/* FRANCHISE ENQUIRY */}
<section
  id="contact"
  className="bg-white px-3 py-6 sm:px-6 sm:py-10 lg:px-8"
>
  <div className="mx-auto max-w-7xl rounded-3xl border border-theme-border/60 bg-theme-surface p-5 sm:p-7 lg:p-9">
    <div className="grid items-stretch gap-6 lg:grid-cols-[0.75fr_1.55fr] lg:gap-8">

      {/* LEFT SIDE - VERTICALLY CENTERED */}
      <div className="flex flex-col justify-center lg:sticky lg:top-8 lg:self-stretch">
        <SectionTag>Get Started</SectionTag>

        <h2 className="mt-3 text-[28px] font-bold leading-[1.12] tracking-tight text-theme-ink sm:text-[36px]">
          Send Your{" "}
          <span className="text-theme-primary">Franchise Inquiry</span>
        </h2>

        <p className="mt-3 max-w-sm text-sm font-medium leading-6 text-theme-ink-muted sm:text-base">
          Take the first step towards building a healthier community with
          EatProtein. Our team will get in touch with you shortly.
        </p>

        <div className="mt-5 space-y-3 text-sm font-medium text-theme-ink-muted">
          <a
            href="tel:+919440701380"
            className="flex items-center gap-2 transition hover:text-theme-primary"
          >
            <Phone size={16} className="shrink-0 text-theme-primary" />
            +91 9440701380
          </a>

          <a
            href="mailto:support@eatprotein.in"
            className="flex items-center gap-2 transition hover:text-theme-primary"
          >
            <Mail size={16} className="shrink-0 text-theme-primary" />
            support@eatprotein.in
          </a>
        </div>
      </div>

      {/* RIGHT SIDE - FORM */}
      <div className="rounded-2xl border border-theme-border/80 bg-white p-5 shadow-sm sm:p-6">
        {status === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-[300px] flex-col items-center justify-center text-center"
          >
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-theme-sparkle-soft text-theme-sparkle">
              <CheckCircle2 size={36} />
            </div>

            <h3 className="mt-4 text-xl font-bold text-theme-ink">
              Thank You for Your Interest!
            </h3>

            <p className="mt-2 max-w-md text-sm font-medium leading-6 text-theme-ink-muted">
              {message}
            </p>

            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setMessage("");
                setErrors({});
              }}
              className="mt-5 rounded-xl border-2 border-theme-primary px-5 py-2.5 text-sm font-semibold text-theme-primary transition hover:bg-theme-primary hover:text-white"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-bold text-theme-ink sm:text-2xl">
              Franchise Inquiry
            </h3>

            <p className="mt-1 text-sm font-medium text-theme-ink-muted">
              Share your details and our team will contact you.
            </p>

            <form
              noValidate
              onSubmit={handleSubmit}
              className="mt-5 space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">

                {/* FULL NAME */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-xs font-bold text-theme-ink"
                  >
                    Full Name <span className="text-theme-accent">*</span>
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    minLength={3}
                    maxLength={100}
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "fullName-error" : undefined
                    }
                    className={fieldClass("fullName")}
                  />

                  <FieldError id="fullName-error">
                    {errors.fullName}
                  </FieldError>
                </div>

                {/* PHONE NUMBER */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-xs font-bold text-theme-ink"
                  >
                    Phone Number <span className="text-theme-accent">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter 10-digit mobile number"
                    autoComplete="tel"
                    maxLength={10}
                    minLength={10}
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "phone-error" : undefined
                    }
                    className={fieldClass("phone")}
                  />

                  <FieldError id="phone-error">
                    {errors.phone}
                  </FieldError>
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-bold text-theme-ink"
                  >
                    Email Address <span className="text-theme-accent">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    maxLength={254}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "email-error" : undefined
                    }
                    className={fieldClass("email")}
                  />

                  <FieldError id="email-error">
                    {errors.email}
                  </FieldError>
                </div>

                {/* CITY / AREA */}
                <div>
                  <label
                    htmlFor="location"
                    className="mb-1.5 block text-xs font-bold text-theme-ink"
                  >
                    Preferred City / Area{" "}
                    <span className="text-theme-accent">*</span>
                  </label>

                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter city / area"
                    autoComplete="address-level2"
                    maxLength={150}
                    required
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? "location-error" : undefined
                    }
                    className={fieldClass("location")}
                  />

                  <FieldError id="location-error">
                    {errors.location}
                  </FieldError>
                </div>

                {/* INVESTMENT BUDGET */}
                <div>
                  <label
                    htmlFor="investment"
                    className="mb-1.5 block text-xs font-bold text-theme-ink"
                  >
                    Approximate Investment Budget
                  </label>

                  <select
                    id="investment"
                    name="investment"
                    value={formData.investment}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.investment)}
                    aria-describedby={
                      errors.investment ? "investment-error" : undefined
                    }
                    className={`${fieldClass("investment")} text-theme-ink`}
                  >
                    <option value="">Select your budget range</option>
                    <option value="Below ₹5 Lakhs">Below ₹5 Lakhs</option>
                    <option value="₹5–10 Lakhs">₹5–10 Lakhs</option>
                    <option value="₹10–20 Lakhs">₹10–20 Lakhs</option>
                    <option value="Above ₹20 Lakhs">Above ₹20 Lakhs</option>
                    <option value="Need guidance">Need guidance</option>
                  </select>

                  <FieldError id="investment-error">
                    {errors.investment}
                  </FieldError>
                </div>

                {/* INTEREST */}
                <div>
                  <label
                    htmlFor="interest"
                    className="mb-1.5 block text-xs font-bold text-theme-ink"
                  >
                    Tell Us About Your Interest
                  </label>

                  <input
                    id="interest"
                    name="interest"
                    type="text"
                    value={formData.interest}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your interest"
                    maxLength={1000}
                    aria-invalid={Boolean(errors.interest)}
                    aria-describedby={
                      errors.interest ? "interest-error" : undefined
                    }
                    className={fieldClass("interest")}
                  />

                  <FieldError id="interest-error">
                    {errors.interest}
                  </FieldError>

                  <p className="mt-1 text-right text-[11px] font-medium text-theme-ink-muted">
                    {formData.interest.length}/1000
                  </p>
                </div>
              </div>

              {/* SUBMISSION ERROR */}
              {status === "error" && (
                <p
                  role="alert"
                  aria-live="assertive"
                  className="rounded-xl bg-red-50 px-3 py-2 text-xs leading-5 text-red-700"
                >
                  {message}
                </p>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-theme-accent px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
              >
                {status === "sending" ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Sending Inquiry...
                  </>
                ) : (
                  <>
                    Submit Inquiry
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

              <p className="text-center text-xs font-medium leading-5 text-theme-ink-muted">
                Your details will be submitted securely for follow-up
                about your EatProtein franchise inquiry.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  </div>
</section>

    </main>
  );
}
