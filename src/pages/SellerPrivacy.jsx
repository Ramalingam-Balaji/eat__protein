import PolicyPage from "../components/PolicyPage";
import {
  ShieldCheck,
  Database,
  Settings2,
  Share2,
  UserCheck,
  Lock,
  Archive,
  UserCog,
  Cookie,
  Link2,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  User,
  Scale,
} from "lucide-react";

const EFFECTIVE_DATE = "14 December 2026";
const LAST_UPDATED = "14 December 2026";
const OPERATOR_NAME = "Manoj Kumar Software Services LLP";
const REGISTERED_OFFICE =
  "Mannschaft Infotech, 3rd Floor, Pallaki Enclave, Bapuji Nagar, Kavali, Nellore Dist-524201, Andhra Pradesh, India";

const contactInfo = [
  { icon: User, label: "Name", links: [{ value: "Manoj Kumar P" }] },
  {
    icon: Mail,
    label: "Email",
    links: [{ value: "support@eatprotein.in", href: "mailto:support@eatprotein.in" }],
  },
  {
    icon: Phone,
    label: "Phone",
    links: [{ value: "+91 9440701380", href: "tel:+919440701380" }],
  },
  { icon: MapPin, label: "Address", links: [{ value: REGISTERED_OFFICE }] },
];

const sections = [
  {
    id: "introduction",
    icon: ShieldCheck,
    title: "Introduction",
    details: [
      { label: "Platform Operator", value: `${OPERATOR_NAME}, operating under the brand EatProtein` },
      { label: "Registered Office", value: REGISTERED_OFFICE },
      {
        label: "Privacy Contact",
        value: "support@eatprotein.in",
        href: "mailto:support@eatprotein.in",
      },
    ],
    after: [
      "EatProtein respects the privacy of sellers, store owners, business representatives and authorised personnel who register or interact with our website, mobile application and seller dashboard.",
      "This Seller Privacy Notice explains how we collect, use, store, process and share personal information and business-related information during seller registration, verification, onboarding, order fulfilment, payments and ongoing marketplace operations.",
      "This Notice applies to seller applicants, approved sellers, store owners, proprietors, partners, directors, authorised representatives and other individuals whose information is submitted through the Platform.",
    ],
  },
  {
    id: "information-we-collect",
    icon: Database,
    title: "Information We Collect",
    paragraphs: [
      "Depending on the seller’s business type and services used, we may collect the following information.",
    ],
    subsections: [
      {
        heading: "A. Personal and Contact Information",
        list: [
          "Full name.",
          "Mobile number and email address.",
          "Designation and relationship with the business.",
          "Identity and verification information, where legally required.",
          "OTP verification records and account login information.",
        ],
      },
      {
        heading: "B. Business Information",
        list: [
          "Legal business name and trade name.",
          "Business constitution.",
          "PAN and applicable GST registration information.",
          "FSSAI licence or registration details.",
          "Business registration and supporting documents.",
          "Business address and store details.",
          "Business category and product information.",
        ],
      },
      {
        heading: "C. Store Location Information",
        body: "Location information may be used to verify the store, determine the applicable service area and support location-based marketplace operations.",
        list: [
          "Store address and PIN code.",
          "State, city and locality.",
          "GPS coordinates or device location, where permission is provided.",
          "Store photographs and location verification information.",
        ],
      },
      {
        heading: "D. Financial and Payment Information",
        body: "Payment information may be processed through authorised payment gateway and banking partners. EatProtein does not intend to collect or store payment gateway passwords or banking login credentials.",
        list: [
          "Bank account holder name.",
          "Bank account number and IFSC, where required.",
          "Payment gateway onboarding and linked account identifiers.",
          "KYC and bank verification status.",
          "Transaction, refund and settlement records.",
        ],
      },
      {
        heading: "E. Operational Information",
        list: [
          "Products, categories and prices.",
          "Inventory and order records.",
          "Customer complaints and fulfilment history.",
          "Seller dashboard activity.",
          "Support requests and communications.",
          "Account status and compliance records.",
        ],
      },
      {
        heading: "F. Technical Information",
        list: [
          "IP address and device information.",
          "Browser and application information.",
          "Login history and timestamps.",
          "Security logs and activity records.",
          "Cookies and similar technologies, where used.",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    icon: Settings2,
    title: "How We Use Your Information",
    paragraphs: ["EatProtein may use seller information for the following purposes:"],
    list: [
      "Seller registration and account creation.",
      "Identity, business, address and document verification.",
      "Store approval and activation.",
      "Category, subcategory and product assignment.",
      "Product catalogue and pricing management.",
      "Order processing and fulfilment coordination.",
      "Payment gateway onboarding and seller settlements.",
      "Tax, accounting and regulatory compliance.",
      "Customer complaint handling and dispute resolution.",
      "Fraud prevention, security and misuse detection.",
      "Platform improvement and operational analytics.",
      "Communication about account status, orders, settlements and compliance.",
      "Responding to lawful requests from authorities.",
      "Sending promotional communications where the seller has provided the necessary permission.",
    ],
    note: "We will use information only for purposes permitted by applicable law and this Notice.",
  },
  {
    id: "sharing-of-information",
    icon: Share2,
    title: "Sharing of Information",
    paragraphs: [
      "EatProtein may share relevant information with authorised service providers and third parties where necessary for Platform operations.",
      "These may include:",
    ],
    list: [
      "Payment gateways and settlement service providers.",
      "Banking and KYC verification partners.",
      "Cloud hosting and technology service providers.",
      "Delivery and logistics partners.",
      "Communication service providers for OTP, email and SMS.",
      "Customer support and operational service providers.",
      "Auditors, accountants, legal advisers and professional consultants.",
      "Government authorities and regulatory bodies where legally required.",
    ],
    after: [
      "We will seek to limit information shared to what is reasonably necessary for the relevant purpose.",
    ],
    note: "We do not sell seller personal information as a commercial data product.",
  },
  {
    id: "seller-responsibilities",
    icon: UserCheck,
    title: "Seller Responsibilities",
    paragraphs: [
      "The Seller must ensure that information submitted about its business, owners, representatives and authorised personnel is accurate and submitted lawfully.",
      "Where the Seller submits another person’s personal information, the Seller must have the authority or other lawful basis required to provide that information to EatProtein.",
    ],
    warning:
      "The Seller must not submit identity documents, bank details or personal information of another individual without appropriate authority.",
  },
  {
    id: "data-security",
    icon: Lock,
    title: "Data Security",
    paragraphs: [
      "EatProtein will implement reasonable technical and organisational safeguards to protect information against unauthorised access, disclosure, alteration, loss or misuse.",
      "These measures may include:",
    ],
    list: [
      "Access controls and role-based permissions.",
      "Encryption and secure data transmission.",
      "Authentication and account security.",
      "Audit logs and monitoring.",
      "Secure document storage.",
      "Vendor and service-provider controls.",
      "Backup and incident response procedures.",
    ],
    note: "No electronic system can guarantee absolute security. Sellers must also protect their login credentials and immediately report suspected account compromise.",
  },
  {
    id: "data-retention",
    icon: Archive,
    title: "Data Retention",
    paragraphs: [
      "EatProtein will retain seller information for as long as reasonably necessary for registration, account operations, transactions, customer support, tax, accounting, legal compliance, dispute resolution and security purposes.",
      "Information may be retained for longer where required by applicable law or where necessary to establish, exercise or defend legal claims.",
      "When information is no longer required, EatProtein will take appropriate steps to delete or anonymise it, subject to legal retention requirements and technical limitations.",
    ],
  },
  {
    id: "seller-rights",
    icon: UserCog,
    title: "Seller Rights and Requests",
    paragraphs: ["Subject to applicable law, sellers and relevant individuals may request:"],
    list: [
      "Access to their personal information.",
      "Correction or updating of inaccurate information.",
      "Information about relevant processing.",
      "Withdrawal of consent where processing is based on consent.",
      "Deletion of personal information where legally applicable.",
      "Grievance redressal.",
    ],
    after: ["Requests can be submitted using the contact information in this Notice."],
    note: "Withdrawal of consent will not affect processing already lawfully undertaken before withdrawal. Certain information may need to be retained to comply with legal obligations or resolve outstanding transactions.",
  },
  {
    id: "cookies-and-analytics",
    icon: Cookie,
    title: "Cookies and Platform Analytics",
    paragraphs: [
      "EatProtein may use cookies, application analytics and similar technologies to maintain sessions, improve Platform performance, protect accounts and understand usage.",
      "Where required, appropriate notices and choices will be provided for non-essential cookies or tracking technologies.",
    ],
  },
  {
    id: "third-party-services",
    icon: Link2,
    title: "Third-Party Services",
    paragraphs: [
      "The EatProtein Platform may integrate with third-party services, including payment gateways, verification providers, communication providers, cloud infrastructure and logistics partners.",
      "Such providers may process relevant information under their own applicable terms and privacy notices, as well as contractual arrangements with EatProtein.",
      "Sellers should review the relevant third-party policies where applicable.",
    ],
  },
  {
    id: "changes-to-this-notice",
    icon: RefreshCw,
    title: "Changes to This Notice",
    paragraphs: [
      "EatProtein may update this Seller Privacy Notice to reflect changes in its business, technology, operations or applicable law.",
      "The revised Notice will be published on the website or Seller Dashboard with an updated revision date.",
      "Where required by law, EatProtein will provide additional notice or obtain consent for changes in processing purposes.",
    ],
  },
  {
    id: "privacy-contact",
    icon: Mail,
    title: "Privacy Contact and Grievance Redressal",
    paragraphs: [
      "For privacy-related questions, requests, complaints or concerns, contact EatProtein Privacy / Grievance Contact:",
    ],
    contact: contactInfo,
    note: "EatProtein will acknowledge and handle privacy-related grievances within applicable legal timelines.",
  },
  {
    id: "applicable-law",
    icon: Scale,
    title: "Applicable Law",
    paragraphs: [
      "This Notice will be interpreted in accordance with applicable Indian laws, including the Digital Personal Data Protection Act, 2023 and rules and regulations applicable to the relevant processing activities, as they come into force.",
    ],
  },
];

export default function SellerPrivacy() {
  return (
    <PolicyPage
      badge="Seller privacy"
      titleLead="Seller"
      titleAccent="Privacy Notice"
      intro="How EatProtein collects, uses, shares and protects the information of sellers, store owners and their representatives."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, `Last updated: ${LAST_UPDATED}`]}
      sections={sections}
    />
  );
}
