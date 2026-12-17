import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Coins,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  LoaderCircle,
  Map as MapIcon,
  MapPin,
  Network,
  Play,
  Search,
  ShieldCheck,
  Store,
  TrendingUp,
  Truck,
  X,
} from "lucide-react";
import { scrollToSection } from "../utils/scrollToSection";

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */

// Set a video's `src` (e.g. "/videos/franchise-1.mp4") to make its card
// play. Empty = the card shows "coming soon".

const heroHighlights = ["Digital Franchise", "Low Investment", "High Growth Market"];

const highlights = [
  {
    icon: Store,
    title: "No Physical Store Required",
    text: "Run a business without setting up a shop or warehouse.",
  },
  {
    icon: Layers,
    title: "FOCO Model",
    text: "You own the territory. We operate, support and grow it together.",
  },
  {
    icon: MapPin,
    title: "Territory Ownership",
    text: "Get exclusive rights for Area, City, District or State (as per agreement).",
  },
  {
    icon: Coins,
    title: "Revenue Share",
    text: "Earn 30% of the eligible net contribution after agreed expenses.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "High Growth Opportunity",
    text: "Be part of the fast-growing protein and healthy food market.",
  },
];

const steps = [
  {
    icon: ClipboardCheck,
    title: "Apply Online",
    text: "Register your interest with basic details.",
  },
  {
    icon: Search,
    title: "Area Evaluation",
    text: "We assess your preferred area and market potential.",
  },
  {
    icon: Handshake,
    title: "Agreement",
    text: "Sign the franchise agreement and get onboarded.",
  },
  {
    icon: Store,
    title: "Store Network",
    text: "We onboard local stores and vendors in your area.",
  },
  {
    icon: Truck,
    title: "Orders & Revenue",
    text: "Customers order via EatProtein app and you earn your share.",
  },
];

const videos = [
  { title: "A New Business Opportunity!", duration: "0:58", image: "/assets/franchise.webp", src: "" },
  { title: "Why Protein? Why Now?", duration: "0:54", image: "/assets/category-pulses.webp", src: "" },
  { title: "No Physical Store Required", duration: "0:52", image: "/assets/eatprotein-app.webp", src: "" },
  { title: "How the Franchise Works?", duration: "0:55", image: "/assets/franchise-hero-reference.webp", src: "" },
  { title: "How Do You Earn?", duration: "0:56", image: "/assets/franchise-store.webp", src: "" },
  { title: "Choose Your Territory", image: "/assets/store-partner-hero.webp", src: "" },
  { title: "Building Your Store Network", image: "/assets/store-partner-community.webp", src: "" },
  { title: "The EatProtein App & Dashboard", image: "/assets/app-phones.webp", src: "" },
  { title: "Training & Marketing Support", image: "/assets/franchise-community-reference.webp", src: "" },
  { title: "How to Get Started", image: "/assets/category-nuts.webp", src: "" },
];

const territories = [
  {
    value: "Area",
    icon: MapPin,
    title: "Area Franchise",
    text: "Start with your local area.",
    price: "From ₹5 Lakhs*",
    tone: "from-theme-sparkle-soft to-white",
  },
  {
    value: "City",
    icon: Building2,
    title: "City Franchise",
    text: "Build a strong city-wide network.",
    price: "Custom Investment",
    tone: "from-theme-accent-soft to-white",
  },
  {
    value: "District",
    icon: MapIcon,
    title: "District Franchise",
    text: "Expand across the district.",
    price: "Custom Investment",
    tone: "from-theme-surface-alt to-white",
  },
  {
    value: "State",
    icon: Landmark,
    title: "State Franchise",
    text: "Lead EatProtein in your state.",
    price: "Custom Investment",
    tone: "from-theme-surface to-white",
  },
];

const partnerReasons = [
  "Exclusive territory rights",
  "EatProtein app & technology platform",
  "Complete branding & marketing kit",
  "Digital marketing & campaign support",
  "Store onboarding & vendor coordination",
  "Transparent dashboard (orders, revenue, settlements)",
  "Ongoing training and operational support",
];

const earningSteps = [
  {
    icon: Store,
    title: "Orders in Your Territory",
    text: "Every order placed on the EatProtein app from partner stores in your area counts towards your earnings.",
  },
  {
    icon: Coins,
    title: "Net Contribution",
    text: "From each eligible order, the agreed operating expenses are deducted to arrive at the net contribution.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Your 30% Share",
    text: "You receive 30% of that net contribution, tracked live and settled transparently through your dashboard.",
  },
];

const bottomStrip = [
  { icon: HeartPulse, text: "Growing Health & Wellness Market" },
  { icon: Network, text: "Multi-Category Protein Foods" },
  { icon: TrendingUp, text: "Scalable & Profitable Model" },
  { icon: ShieldCheck, text: "Long-Term Partnership" },
];

/* ------------------------------------------------------------------ */
/*  FORM CONFIG                                                        */
/* ------------------------------------------------------------------ */

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  territory: "",
  investment: "",
  interest: "",
};

const territoryOptions = territories.map((item) => item.value);

const investmentOptions = [
  "₹5–10 Lakhs",
  "₹10–25 Lakhs",
  "₹25–50 Lakhs",
  "Above ₹50 Lakhs",
  "Need guidance",
];

function validateField(name, rawValue) {
  const value = rawValue.trim();

  switch (name) {
    case "fullName":
      if (!value) return "Full name is required.";
      if (value.length < 3) return "Full name must contain at least 3 characters.";
      if (value.length > 100) return "Full name cannot exceed 100 characters.";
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
      if (value.length > 254) return "Email address cannot exceed 254 characters.";
      if (/\s/.test(value)) return "Email address cannot contain spaces.";

      const invalidEmail = "Enter a valid email address, for example name@example.com.";
      const parts = value.split("@");
      if (parts.length !== 2) return invalidEmail;

      const [local, domain] = parts;
      if (
        !local ||
        local.length > 64 ||
        !/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(local)
      )
        return invalidEmail;

      const labels = domain.split(".");
      if (
        labels.length < 2 ||
        !labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ||
        !/^[a-z]{2,}$/.test(labels[labels.length - 1])
      )
        return invalidEmail;

      return "";
    }

    case "territory":
      if (!value) return "Please select your preferred territory.";
      if (!territoryOptions.includes(value)) return "Please select a valid territory.";
      return "";

    case "investment":
      if (!value) return "Please select your investment budget.";
      if (!investmentOptions.includes(value)) return "Please select a valid investment budget.";
      return "";

    case "interest":
      if (rawValue.length > 1000) return "Interest details cannot exceed 1000 characters.";
      return "";

    default:
      return "";
  }
}

/* ------------------------------------------------------------------ */
/*  SMALL UI PIECES                                                    */
/* ------------------------------------------------------------------ */

function Eyebrow({ children, className = "" }) {
  return (
    <p
      className={`text-[11px] font-bold uppercase tracking-[0.16em] text-theme-primary sm:text-xs ${className}`}
    >
      {children}
    </p>
  );
}

function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-xs leading-4 text-red-600">
      {children}
    </p>
  );
}

function Label({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-bold text-theme-ink">
      {children} {required && <span className="text-theme-accent">*</span>}
    </label>
  );
}

function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return undefined;
    const onKey = (event) => event.key === "Escape" && onClose();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-theme-primary-deep shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-theme-ink transition hover:bg-white"
        >
          <X size={18} />
        </button>

        {video.src ? (
          <video src={video.src} controls autoPlay className="aspect-video w-full bg-black" />
        ) : (
          <div className="relative aspect-video w-full">
            <img
              src={video.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15">
                <Play size={26} className="fill-white" />
              </span>
              <h3 className="mt-4 text-lg font-bold sm:text-2xl">{video.title}</h3>
              <p className="mt-2 max-w-md text-sm text-white/80">
                This video will be available soon. Register your interest and our
                franchise team will walk you through the full opportunity.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function Franchise() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [activeVideo, setActiveVideo] = useState(null);
  const sliderRef = useRef(null);

  const goToForm = () => scrollToSection("contact");
  const goToVideos = () => scrollToSection("franchise-videos");

  const selectTerritory = (value) => {
    setFormData((previous) => ({ ...previous, territory: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next.territory;
      return next;
    });
    goToForm();
  };

  const slide = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;
    slider.scrollBy({ left: direction * slider.clientWidth * 0.8, behavior: "smooth" });
  };

  const setFieldError = (name, error) =>
    setErrors((previous) => {
      const next = { ...previous };
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });

  const handleChange = (event) => {
    const { name, value } = event.target;
    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : name === "email"
          ? value.toLowerCase()
          : value;

    setFormData((previous) => ({ ...previous, [name]: updatedValue }));

    // Re-check live only once a field already shows an error.
    if (errors[name]) setFieldError(name, validateField(name, updatedValue));

    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setFieldError(name, validateField(name, value));
  };

  const fieldClass = (name) =>
    `w-full rounded-lg border ${
      errors[name] ? "border-red-500 bg-red-50" : "border-theme-border bg-white"
    } px-3 py-2.5 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-2 ${
      errors[name] ? "focus:ring-red-100" : "focus:ring-theme-surface-alt"
    }`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const newErrors = {};
    Object.keys(initialForm).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });
    setErrors(newErrors);

    const firstInvalid = Object.keys(initialForm).find((field) => newErrors[field]);
    if (firstInvalid) {
      setStatus("idle");
      setMessage("");
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");
    setMessage("");

    const territory = `${formData.territory} Franchise`;
    const templateParams = {
      fullName: formData.fullName.trim(),
      phone: `+91 ${formData.phone.trim()}`,
      email: formData.email.trim(),
      territory,
      // Kept for the existing EmailJS template, which reads {{location}}.
      location: territory,
      investment: formData.investment,
      interest: formData.interest.trim() || "Not specified",
    };

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_FRANCHISE_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_FRANCHISE_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_FRANCHISE_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing.");
      }

      const response = await emailjs.send(serviceId, templateId, templateParams, {
        publicKey,
      });

      if (response.status !== 200) {
        throw new Error("EmailJS could not send the inquiry.");
      }

      setStatus("success");
      setMessage(
        "Your franchise inquiry has been submitted successfully. Our franchise team will review your details and get back to you soon.",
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
      {/* ============================ HERO ============================ */}
      <section
        id="franchise"
        className="relative bg-gradient-to-br from-theme-sparkle-soft via-white to-theme-surface-alt"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 pb-6 pt-7 sm:px-6 sm:pt-10 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:px-8 lg:pb-8 lg:pt-10">
          <div>
            <span className="inline-flex rounded-full border border-theme-sparkle-border bg-theme-sparkle-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-theme-primary">
              Franchise Opportunity
            </span>

            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.08] tracking-tight text-theme-primary-dark sm:text-[46px] lg:text-[52px]">
              Own Your Territory.
              <br />
              Grow with <span className="text-theme-accent">EatProtein</span>.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] font-medium leading-7 text-theme-ink-muted sm:text-lg">
              Be the exclusive EatProtein Franchise Partner in your Area, City,
              District or State and build a profitable, high-impact health and
              wellness business.
            </p>

            <div className="mt-6 flex flex-col gap-3 min-[460px]:flex-row">
              <button
                type="button"
                onClick={goToForm}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-theme-accent/25 transition hover:-translate-y-0.5 hover:bg-theme-accent-hover sm:text-base"
              >
                Register Your Interest
                <ArrowRight size={18} />
              </button>

              {/*<button
                type="button"
                onClick={() => setActiveVideo(overview)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-theme-primary bg-white px-6 py-3 text-sm font-bold text-theme-primary transition hover:-translate-y-0.5 hover:bg-theme-surface-alt sm:text-base"
              >
                <Play size={16} className="fill-theme-primary" />
                Watch 1-Min Overview
              </button>*/}
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {heroHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-sm font-semibold text-theme-ink"
                >
                  <CheckCircle2 size={18} className="fill-theme-sparkle text-white" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Hero image */}
          <div className="relative w-full overflow-hidden rounded-3xl border-4 border-white shadow-[0_20px_50px_-20px_rgb(0_75_69/0.45)]">
            <img
              src="/assets/franchise-hero-reference.webp"
              alt="EatProtein partner stores across a territory map"
              className="aspect-[16/10] w-full object-cover"
            />

            {/* <div className="absolute right-3 top-3 max-w-[58%] rounded-xl bg-theme-primary-dark/95 px-3 py-2 text-white shadow-lg sm:right-4 sm:top-4 sm:px-4 sm:py-2.5">
              <p className="text-sm font-extrabold sm:text-base">FOCO Model</p>
              <p className="text-[10px] font-medium leading-4 text-white/85 sm:text-xs">
                (Franchise Owned, Company Operated)
              </p>
            </div> */}
          </div>
        </div>

        {/* Highlights strip */}
        <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-theme-border/60 bg-white/90 p-4 shadow-card min-[480px]:grid-cols-2 sm:p-5 md:grid-cols-3 lg:grid-cols-5 lg:gap-0">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <div
                key={title}
                className={`flex items-start gap-3 lg:px-4 ${
                  index > 0 ? "lg:border-l lg:border-theme-border/70" : ""
                }`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-theme-sparkle-soft text-theme-primary">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-theme-ink">{title}</h3>
                  <p className="mt-0.5 text-xs font-medium leading-[1.55] text-theme-ink-muted">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== HOW IT WORKS ======================== */}
      <section id="how-it-works" className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <Eyebrow>How the Franchise Works</Eyebrow>
            <h2 className="mt-1.5 text-[26px] font-extrabold tracking-tight text-theme-ink sm:text-[34px]">
              A Simple and Transparent Model
            </h2>
            <p className="mt-1 text-sm font-medium text-theme-ink-muted sm:text-base">
              A step-by-step journey from partnership to earnings.
            </p>
          </div>

          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-2">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li
                key={title}
                className="relative flex items-start gap-4 rounded-2xl border border-theme-border/50 bg-white p-4 shadow-sm lg:flex-col lg:items-center lg:border-0 lg:bg-transparent lg:p-0 lg:text-center lg:shadow-none"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-theme-sparkle-border bg-white text-theme-primary shadow-card lg:h-16 lg:w-16">
                  <Icon size={28} />
                </span>

                {index < steps.length - 1 && (
                  <ArrowRight
                    size={22}
                    aria-hidden="true"
                    className="absolute -right-3 top-5 hidden text-theme-ink-muted/50 lg:block"
                  />
                )}

                <div>
                  <h3 className="text-base font-extrabold text-theme-ink lg:mt-3">
                    {index + 1}. {title}
                  </h3>
                  <p className="mt-1 text-sm font-medium leading-5 text-theme-ink-muted lg:mx-auto lg:max-w-[200px]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ======================== VIDEO SERIES ======================== */}
      <section id="franchise-videos" className="px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 rounded-3xl border border-theme-sparkle-border/70 bg-gradient-to-r from-theme-sparkle-soft via-white to-theme-sparkle-soft p-5 sm:p-7 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-6">
          <div>
            <span className="inline-flex rounded-full bg-theme-sparkle-border/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-theme-primary-dark">
              Franchise Video Series
            </span>
            <h2 className="mt-3 text-[24px] font-extrabold leading-tight tracking-tight text-theme-ink sm:text-[28px]">
              Understand the <span className="text-theme-primary">EatProtein Franchise</span>{" "}
              in 10 Short Videos
            </h2>
            <p className="mt-2 text-sm font-medium leading-6 text-theme-ink-muted">
              Learn the complete opportunity, business model, earnings and how to get
              started.
            </p>
          </div>

          <div className="min-w-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => slide(-1)}
                aria-label="Previous videos"
                className="absolute -left-3 top-[38%] z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-theme-border bg-white text-theme-ink shadow-md transition hover:bg-theme-surface-alt sm:grid"
              >
                <ChevronLeft size={18} />
              </button>

              <div
                ref={sliderRef}
                className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {videos.map((video, index) => (
                  <button
                    key={video.title}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="group w-[160px] shrink-0 snap-start overflow-hidden rounded-xl border border-theme-border/50 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-card sm:w-[170px]"
                  >
                    <div className="relative">
                      <img
                        src={video.image}
                        alt=""
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <span className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/20">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/90 opacity-0 shadow transition group-hover:opacity-100">
                          <Play size={15} className="ml-0.5 fill-theme-primary text-theme-primary" />
                        </span>
                      </span>
                      {video.duration && (
                        <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-bold text-white">
                          {video.duration}
                        </span>
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="text-[11px] font-semibold text-theme-ink-muted">
                        Video {index + 1}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[13px] font-bold leading-[1.3] text-theme-ink">
                        {video.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => slide(1)}
                aria-label="Next videos"
                className="absolute -right-3 top-[38%] z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-theme-border bg-white text-theme-ink shadow-md transition hover:bg-theme-surface-alt sm:grid"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={() => setActiveVideo(videos[0])}
                className="inline-flex items-center gap-2 rounded-full border-2 border-theme-primary bg-white px-5 py-2 text-sm font-bold text-theme-primary transition hover:bg-theme-primary hover:text-white"
              >
                <Play size={14} className="fill-current" />
                Watch Full Franchise Series
              </button>
            </div> */}
          </div>
        </div>
      </section>

      {/* ======================== TERRITORIES ========================= */}
      <section id="territories" className="px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <Eyebrow>Choose Your Territory</Eyebrow>
            <h2 className="mt-1.5 text-[26px] font-extrabold tracking-tight text-theme-ink sm:text-[34px]">
              Franchise Opportunities for Every Scale
            </h2>
            <p className="mt-1 text-sm font-medium text-theme-ink-muted sm:text-base">
              Choose the right territory based on your investment and business goals.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {territories.map(({ value, icon: Icon, title, text, price, tone }) => (
              <button
                key={value}
                type="button"
                onClick={() => selectTerritory(value)}
                className={`group relative overflow-hidden rounded-2xl border border-theme-border/60 bg-gradient-to-br ${tone} p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-theme-border-strong hover:shadow-card`}
              >
                <Icon
                  size={110}
                  strokeWidth={1}
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 -right-4 text-theme-primary/10 transition group-hover:text-theme-primary/15"
                />

                <div className="relative flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-theme-primary shadow-sm">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-theme-ink">{title}</h3>
                    <p className="text-sm font-medium text-theme-ink-muted">{text}</p>
                  </div>
                </div>

                <div className="relative mt-5 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-3 py-1.5 font-extrabold ${
                      value === "Area"
                        ? "bg-theme-sparkle-border/60 text-base text-theme-primary-dark"
                        : "bg-white/90 text-sm text-theme-primary-dark shadow-sm"
                    }`}
                  >
                    {price}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-theme-accent opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                    Enquire <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= EARNINGS =========================== */}
      <section className="px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="relative mx-auto grid max-w-7xl gap-4 overflow-hidden rounded-3xl bg-gradient-to-r from-theme-primary-deep via-theme-primary-dark to-theme-primary px-4 py-5 text-white shadow-soft sm:px-6 lg:grid-cols-[1.15fr_1fr_1fr] lg:items-center lg:gap-x-6 lg:gap-y-4">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative flex items-center gap-3">
            <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-theme-accent-gold min-[420px]:grid">
              <TrendingUp size={26} strokeWidth={2.5} />
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                How Much Can You Earn?
              </h2>
              <p className="mt-0.5 text-sm font-medium leading-5 text-white/85">
                Earn <span className="font-extrabold text-theme-accent-gold">30%</span> of
                the eligible net contribution after agreed expenses.
              </p>
            </div>
          </div>

          <div className="relative border-white/20 lg:border-l lg:pl-6">
            <p className="text-xs font-semibold text-white/80 sm:text-sm">
              Typical Earning Potential*
            </p>
            <p className="whitespace-nowrap text-[22px] font-extrabold leading-tight text-theme-accent-gold min-[380px]:text-[26px] sm:text-[28px]">
              ₹50,000 – ₹3,00,000
              <span className="ml-1.5 text-xs font-semibold text-white/80 sm:text-sm">
                / month
              </span>
            </p>
          </div>

          <div className="relative flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
            <CalendarDays size={24} className="shrink-0 text-white/90" />
            <p className="text-[13px] font-medium leading-5 text-white/90">
              Example: With ₹5 Lakhs (Area Franchise), you can potentially earn{" "}
              <span className="whitespace-nowrap font-extrabold text-white">
                ₹50,000 – ₹1,00,000/month*
              </span>
            </p>
          </div>

          {/* How earnings work */}
          <div className="relative border-t border-white/15 pt-4 lg:col-span-3">
            <p className="text-sm font-medium leading-5 text-white/80">
              <span className="font-extrabold text-white">How your earnings work: </span>
              no shop or stock needed. Customers in your territory order from EatProtein
              partner stores through the app, and you earn a share of every eligible order.
            </p>

            <ol className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {earningSteps.map(({ icon: Icon, title, text }, index) => (
                <li
                  key={title}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2.5"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-theme-accent-gold/20 text-theme-accent-gold">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="text-[13px] font-extrabold leading-5">
                      {index + 1}. {title}
                    </p>
                    <p className="text-xs font-medium leading-[1.45] text-white/75">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-2.5 text-[11px] font-medium text-white/55">
              *Indicative figures only. Actual earnings depend on territory, order
              volume and the terms of your franchise agreement.
            </p>
          </div>
        </div>
      </section>

      {/* =================== WHY PARTNER + FORM ======================= */}
      <section id="contact" className="px-4 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Why partner */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl border border-theme-sparkle-border/60 bg-gradient-to-br from-theme-sparkle-soft via-white to-theme-surface-alt p-5 shadow-card sm:p-7">
            <div className="grid items-center gap-5 sm:grid-cols-[1fr_250px] lg:grid-cols-[1fr_260px]">
              <div>
                <h2 className="text-[24px] font-extrabold tracking-tight text-theme-ink sm:text-[28px]">
                  Why Partner with <span className="text-theme-primary">EatProtein</span>?
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {partnerReasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-2.5 text-sm font-semibold leading-5 text-theme-ink sm:text-[15px]"
                    >
                      <CheckCircle2
                        size={20}
                        className="mt-px shrink-0 fill-theme-primary text-white"
                      />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>

              <img
                src="/assets/eatprotein-app.webp"
                alt="EatProtein app on a phone"
                loading="lazy"
                className="mx-auto w-full max-w-[250px] rotate-3 drop-shadow-xl sm:max-w-[270px]"
              />
            </div>
          </div>

          {/* Form */}
          <div className="flex flex-col rounded-3xl border border-theme-border/60 bg-white p-5 shadow-card sm:p-7">
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[340px] flex-1 flex-col items-center justify-center text-center"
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
                <h2 className="text-[22px] font-extrabold tracking-tight text-theme-ink sm:text-[26px]">
                  Register Your Franchise Interest
                </h2>
                <p className="mt-1 text-sm font-medium text-theme-ink-muted">
                  Share your details and our franchise team will contact you.
                </p>

                <form noValidate onSubmit={handleSubmit} className="mt-5 flex flex-1 flex-col gap-4">
                  <div className="grid gap-x-4 gap-y-3.5 sm:grid-cols-2">
                    {/* Full name */}
                    <div>
                      <Label htmlFor="fullName" required>
                        Full Name
                      </Label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        maxLength={100}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "fullName-error" : undefined}
                        className={fieldClass("fullName")}
                      />
                      <FieldError id="fullName-error">{errors.fullName}</FieldError>
                    </div>

                    {/* Phone */}
                    <div>
                      <Label htmlFor="phone" required>
                        Phone Number
                      </Label>
                      <div className="flex gap-2">
                        <span className="grid shrink-0 place-items-center rounded-lg border border-theme-border bg-theme-surface-alt px-3 text-sm font-bold text-theme-ink">
                          +91
                        </span>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter 10-digit mobile number"
                          autoComplete="tel-national"
                          maxLength={10}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                          className={`${fieldClass("phone")} min-w-0`}
                        />
                      </div>
                      <FieldError id="phone-error">{errors.phone}</FieldError>
                    </div>

                    {/* Email */}
                    <div>
                      <Label htmlFor="email" required>
                        Email Address
                      </Label>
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
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={fieldClass("email")}
                      />
                      <FieldError id="email-error">{errors.email}</FieldError>
                    </div>

                    {/* Territory */}
                    <div>
                      <Label htmlFor="territory" required>
                        Preferred Territory
                      </Label>
                      <div className="relative">
                        <select
                          id="territory"
                          name="territory"
                          value={formData.territory}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.territory)}
                          aria-describedby={errors.territory ? "territory-error" : undefined}
                          className={`${fieldClass("territory")} appearance-none pr-9 ${
                            formData.territory ? "" : "text-theme-ink-muted/70"
                          }`}
                        >
                          <option value="">Select Territory (Area / City / District / State)</option>
                          {territories.map((item) => (
                            <option key={item.value} value={item.value} className="text-theme-ink">
                              {item.title}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-theme-ink-muted"
                        />
                      </div>
                      <FieldError id="territory-error">{errors.territory}</FieldError>
                    </div>

                    {/* Investment */}
                    <div>
                      <Label htmlFor="investment" required>
                        Approximate Investment Budget
                      </Label>
                      <div className="relative">
                        <select
                          id="investment"
                          name="investment"
                          value={formData.investment}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.investment)}
                          aria-describedby={errors.investment ? "investment-error" : undefined}
                          className={`${fieldClass("investment")} appearance-none pr-9 ${
                            formData.investment ? "" : "text-theme-ink-muted/70"
                          }`}
                        >
                          <option value="">Select budget range</option>
                          {investmentOptions.map((option) => (
                            <option key={option} value={option} className="text-theme-ink">
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-theme-ink-muted"
                        />
                      </div>
                      <FieldError id="investment-error">{errors.investment}</FieldError>
                    </div>

                    {/* Interest */}
                    <div className="sm:row-span-1">
                      <Label htmlFor="interest">Tell Us About Your Interest</Label>
                      <textarea
                        id="interest"
                        name="interest"
                        rows={3}
                        value={formData.interest}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="E.g. preferred location, background, etc."
                        maxLength={1000}
                        aria-invalid={Boolean(errors.interest)}
                        aria-describedby="interest-count"
                        className={`${fieldClass("interest")} resize-y`}
                      />
                      <div className="mt-0.5 flex justify-between gap-2">
                        <FieldError id="interest-error">{errors.interest}</FieldError>
                        <p
                          id="interest-count"
                          className="ml-auto text-[11px] font-medium text-theme-ink-muted"
                        >
                          {formData.interest.length}/1000
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto space-y-3 pt-1">
                  {status === "error" && (
                    <p
                      role="alert"
                      aria-live="assertive"
                      className="rounded-xl bg-red-50 px-3 py-2 text-xs leading-5 text-red-700"
                    >
                      {message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-theme-accent px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-theme-accent/25 transition hover:bg-theme-accent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                  >
                    {status === "sending" ? (
                      <>
                        <LoaderCircle size={17} className="animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        Submit Franchise Inquiry
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs font-medium leading-5 text-theme-ink-muted">
                    Your details are shared securely and used only to follow up on your
                    franchise inquiry.
                  </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ======================== BOTTOM STRIP ======================== */}
      <section className="bg-gradient-to-r from-theme-primary-deep via-theme-primary-dark to-theme-primary">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {bottomStrip.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 text-sm font-bold text-white sm:text-[15px] lg:justify-center"
            >
              <Icon size={30} strokeWidth={1.8} className="shrink-0 text-white/90" />
              {text}
            </li>
          ))}
        </ul>
      </section>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </main>
  );
}
