import { Link } from "react-router-dom";
import PolicyPage from "../components/PolicyPage";
import {
  Building2,
  FileText,
  Store,
  Package,
  UserCheck,
  ShoppingCart,
  CreditCard,
  Truck,
  RotateCcw,
  HeartPulse,
  Ban,
  Copyright,
  Link2,
  Lock,
  UserX,
  AlertTriangle,
  RefreshCw,
  Scale,
  Mail,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";

const EFFECTIVE_DATE = "14 December 2026";
const LAST_UPDATED = "14 December 2026";
// TODO: replace with the city and district whose courts should have jurisdiction.
const JURISDICTION_CITY = "[Insert appropriate city and district]";

const REGISTERED_OFFICE =
  "Mannschaft Infotech, 3rd Floor, Pallaki Enclave, Bapuji Nagar, Kavali, Nellore Dist-524201, Andhra Pradesh, India";

const contactInfo = [
  {
    icon: MapPin,
    label: "Registered Office",
    links: [{ value: REGISTERED_OFFICE }],
  },
  {
    icon: Mail,
    label: "Email",
    links: [
      { value: "support@eatprotein.in", href: "mailto:support@eatprotein.in" },
      {
        value: "projects@mannschaftit.com",
        href: "mailto:projects@mannschaftit.com",
      },
    ],
  },
  {
    icon: Phone,
    label: "Phone",
    links: [
      { value: "+91 9440701380", href: "tel:+919440701380" },
      { value: "+91 7036356760", href: "tel:+917036356760" },
    ],
  },
  {
    icon: Globe,
    label: "Website",
    links: [
      { value: "www.eatprotein.in", href: "https://www.eatprotein.in" },
      { value: "www.mannschaftit.com", href: "https://www.mannschaftit.com" },
    ],
  },
];

const termsSections = [
  {
    id: "about-eatprotein",
    icon: Building2,
    title: "About EatProtein",
    paragraphs: [
      "This website, mobile application and related services (collectively, the “Platform”) are operated under the brand name EatProtein by:",
    ],
    details: [
      { label: "Legal Entity", value: "Mannschaft Software Services LLP" },
      { label: "Registered Office", value: REGISTERED_OFFICE },
      { label: "LLPIN", value: "AAR-4106" },
      {
        label: "Email",
        value: "projects@mannschaftit.com",
        href: "mailto:projects@mannschaftit.com",
      },
      {
        label: "Website",
        value: "www.mannschaftit.com",
        href: "https://www.mannschaftit.com",
      },
      {
        label: "Customer Care",
        value: "+91 7036356760",
        href: "tel:+917036356760",
      },
    ],
    after: [
      "In these Terms, “EatProtein”, “we”, “our” or “us” refers to the above operating entity.",
      "EatProtein operates an online platform that enables customers to discover and purchase food products, protein-rich products, nutrition-related products and services from EatProtein and independent third-party sellers.",
    ],
  },
  {
    id: "acceptance-of-terms",
    icon: FileText,
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing or using the Platform, creating an account, placing an order or using any service, you agree to these Terms and the policies incorporated by reference.",
      "If you do not agree, please do not use the Platform.",
      "These Terms do not limit any rights you may have under applicable Indian consumer protection or other laws.",
    ],
  },
  {
    id: "nature-of-the-platform",
    icon: Store,
    title: "Nature of the Platform",
    paragraphs: ["EatProtein may offer:"],
    list: [
      "Products sold directly by EatProtein.",
      "Products listed and sold by independent third-party sellers.",
      "Food, grocery, dairy, bakery, restaurant and home-food offerings.",
      "Protein packs and nutrition-related products.",
      "Nutrition information, calculators, tracking tools and other digital features.",
    ],
    after: [
      "Where a product is sold by an independent seller, the seller’s identity will be disclosed on the relevant product page or during checkout.",
      "Unless expressly stated otherwise, third-party sellers are independent businesses and are not employees, agents or partners of EatProtein.",
    ],
    note: "EatProtein will continue to discharge its own legal obligations as an e-commerce entity and will not use this clause to exclude responsibilities imposed on it by law.",
  },
  {
    id: "product-information",
    icon: Package,
    title: "Product Information and Availability",
    paragraphs: [
      "We aim to display accurate product names, descriptions, photographs, prices, ingredients, allergens, nutritional information, seller details and other applicable product information.",
      "Product information may be supplied by manufacturers, brand owners or sellers. We take reasonable steps to review listings and require sellers to provide accurate and lawful information.",
      "Product availability, prices and specifications may change. A change will not retrospectively alter an order already accepted, except where permitted by law and appropriately communicated.",
    ],
    warning:
      "You should review the product label and packaging before consumption, particularly for ingredients, allergens, dietary restrictions, storage instructions and expiry or best-before information.",
  },
  {
    id: "user-accounts",
    icon: UserCheck,
    title: "User Accounts",
    paragraphs: [
      "You may need to register an account to access certain Platform features.",
      "You agree to:",
    ],
    list: [
      "Provide accurate and current information.",
      "Keep your registered mobile number and contact details updated.",
      "Protect OTPs and other authentication credentials.",
      "Notify us promptly of suspected unauthorised account access.",
      "Use your account only for lawful purposes.",
    ],
    after: [
      "You are responsible for activity carried out through your account, subject to applicable law and any security failure attributable to us.",
    ],
    note: "Family profiles and profiles relating to children must be used only by an appropriately authorised parent or legal guardian. Our Privacy Policy explains the handling of personal and child-related information.",
  },
  {
    id: "orders-and-contract",
    icon: ShoppingCart,
    title: "Orders and Contract Formation",
    paragraphs: [
      "Placing an order is an offer to purchase the selected product or service.",
      "An order is subject to acceptance, stock availability, seller confirmation, payment authorisation and applicable checks.",
      "The Platform will provide order confirmation and relevant seller and order details. We may cancel an order where there is a genuine stock issue, pricing or listing error, suspected fraud, seller inability to fulfil or another lawful reason.",
    ],
    note: "If payment has already been collected for an order that is cancelled, the applicable refund will be initiated in accordance with the Returns and Refunds Policy and applicable law.",
  },
  {
    id: "prices-and-payments",
    icon: CreditCard,
    title: "Prices, Taxes and Payments",
    paragraphs: [
      "Prices, applicable taxes, delivery fees, platform fees and other charges will be displayed before you confirm your purchase.",
      "Payments may be processed through third-party payment service providers. EatProtein does not ordinarily store complete card credentials.",
      "You agree to use an authorised payment method and provide accurate billing information.",
    ],
    note: "Any cancellation charge imposed by EatProtein or a seller will be subject to applicable law and must not be unfair or inconsistent with the charges imposed on the business for cancellation.",
  },
  {
    id: "delivery-and-fulfilment",
    icon: Truck,
    title: "Delivery and Fulfilment",
    paragraphs: [
      "Orders may be fulfilled by EatProtein, the relevant seller or an authorised delivery partner.",
      "Delivery estimates are indicative unless expressly guaranteed. Delays may occur due to weather, transport disruptions, operational issues or other circumstances.",
      "The seller and EatProtein will address delivery failures, damaged products, incorrect products and other order issues in accordance with their respective legal responsibilities and the published Shipping and Returns Policy.",
    ],
    note: "Nothing in these Terms transfers all risk to the customer merely because a product has been handed to a delivery carrier.",
  },
  {
    id: "cancellation-returns-refunds",
    icon: RotateCcw,
    title: "Cancellation, Returns and Refunds",
    paragraphs: [
      "Order cancellation, returns, exchanges and refunds are governed by the separate Shipping, Cancellation, Returns & Refunds Policy.",
      "Food and perishable products may have reasonable hygiene and safety-based restrictions for change-of-mind returns. However, those restrictions do not remove statutory remedies for defective, deficient, spurious, misdescribed or otherwise legally non-compliant products, or qualifying late delivery.",
    ],
  },
  {
    id: "food-safety-and-nutrition",
    icon: HeartPulse,
    title: "Food Safety and Nutrition Information",
    paragraphs: [
      "Food products listed on the Platform must comply with applicable food safety and labelling requirements.",
      "Sellers are responsible for maintaining applicable food business licences and registrations, product quality, lawful labelling, storage and fulfilment.",
      "EatProtein may verify seller information and request supporting documents. Such verification does not constitute a guarantee that every product is suitable for every customer.",
    ],
    warning:
      "Nutrition information and health-related content are general information and are not a substitute for individual medical advice.",
  },
  {
    id: "acceptable-use",
    icon: Ban,
    title: "Acceptable Use",
    paragraphs: ["You must not:"],
    list: [
      "Use the Platform for unlawful, fraudulent or misleading activity.",
      "Attempt unauthorised access to accounts, systems or data.",
      "Upload malware or interfere with Platform security.",
      "Scrape, copy or commercially exploit Platform content without permission.",
      "Reverse engineer or disrupt the Platform except where such restriction is prohibited by law.",
      "Submit false reviews, fake orders or misleading seller information.",
      "Abuse offers, loyalty benefits or referral programmes.",
    ],
  },
  {
    id: "intellectual-property",
    icon: Copyright,
    title: "Intellectual Property",
    paragraphs: [
      "The EatProtein name, logo, branding, software, design, text, graphics and other original Platform materials are owned by or licensed to the operating entity.",
      "You may use the Platform for personal and lawful purposes. No ownership rights are transferred to you.",
      "Third-party product names, logos and content remain the property of their respective owners.",
    ],
  },
  {
    id: "third-party-services",
    icon: Link2,
    title: "Third-Party Services and Links",
    paragraphs: [
      "The Platform may integrate payment gateways, delivery partners, analytics providers, authentication services and other third-party services.",
      "Their services may be governed by their own terms and privacy notices. EatProtein remains responsible for its own obligations under applicable law.",
    ],
  },
  {
    id: "privacy",
    icon: Lock,
    title: "Privacy and Personal Information",
    paragraphs: [
      <>
        Your use of the Platform is also governed by our separate{" "}
        <Link
          to="/privacy"
          className="font-semibold text-theme-primary underline underline-offset-4 hover:text-theme-accent"
        >
          Privacy Policy
        </Link>
        .
      </>,
      "The Privacy Policy explains how personal information, account information, family profile information, nutrition-related information and other data are collected, used, shared, retained and protected.",
      "Marketing communications will be handled in accordance with applicable consent and communication requirements.",
    ],
  },
  {
    id: "suspension-and-termination",
    icon: UserX,
    title: "Suspension and Termination",
    paragraphs: [
      "We may restrict or suspend access where reasonably necessary to protect users, prevent fraud, address security risks, enforce these Terms or comply with law.",
      "Where appropriate, we will provide notice and an opportunity to resolve the issue.",
    ],
    note: "Suspension will not remove rights relating to orders, refunds, complaints or other statutory remedies.",
  },
  {
    id: "limitation-of-liability",
    icon: AlertTriangle,
    title: "Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, EatProtein will not be liable for indirect or consequential losses arising from use of the Platform.",
      "Nothing in these Terms excludes or limits liability that cannot legally be excluded, including applicable statutory consumer rights, fraud, wilful misconduct or obligations imposed by law.",
      "Nothing in this clause removes the responsibility of EatProtein or a seller for its own acts, omissions or legal obligations.",
    ],
  },
  {
    id: "changes-to-terms",
    icon: RefreshCw,
    title: "Changes to These Terms",
    paragraphs: [
      "We may update these Terms to reflect changes in our services, business model or applicable law.",
      "The updated version will be published with a revised effective date. Material changes will be communicated where required by law.",
    ],
  },
  {
    id: "governing-law",
    icon: Scale,
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms are governed by the laws of India.",
      `Subject to the jurisdiction of consumer commissions and other statutory authorities, disputes will be subject to the courts of ${JURISDICTION_CITY}, Andhra Pradesh, having lawful territorial and pecuniary jurisdiction.`,
    ],
    note: "Nothing in this clause prevents a consumer from exercising statutory remedies before a competent consumer forum or authority.",
  },
  {
    id: "contact",
    icon: Mail,
    title: "Contact",
    paragraphs: [
      "For questions about these Terms: EatProtein – Mannschaft Software Services LLP",
    ],
    contact: contactInfo,
  },
];

export default function Terms() {
  return (
    <PolicyPage
      badge="Legal agreement"
      titleLead="Terms &"
      titleAccent="Conditions"
      intro="Please read these terms and conditions carefully before using the EatProtein Platform. By accessing or using it, you agree to be bound by them."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, `Last updated: ${LAST_UPDATED}`]}
      sections={termsSections}
    />
  );
}
