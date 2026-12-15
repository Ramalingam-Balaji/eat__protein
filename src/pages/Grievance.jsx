import PolicyPage from "../components/PolicyPage";
import {
  Target,
  UserCog,
  MessageSquareWarning,
  MailCheck,
  CheckCircle2,
  ArrowUpCircle,
  Landmark,
  ClipboardList,
  RefreshCw,
} from "lucide-react";

const EFFECTIVE_DATE = "14 December 2026";

// TODO: replace these placeholders with the Grievance Officer's real details.
const GRIEVANCE_OFFICER_NAME = "Manoj kumar P";
const GRIEVANCE_EMAIL = "projects@mannschaftit.com";
const GRIEVANCE_PHONE = "+91 7036356760";

const REGISTERED_OFFICE =
  "Mannschaft Infotech, 3rd Floor, Pallaki Enclave, Bapuji Nagar, Kavali, Nellore Dist-524201, Andhra Pradesh, India";

// Only turn email/phone into links once real values are filled in.
const isPlaceholder = (value) => value.startsWith("[");

const grievanceSections = [
  {
    id: "purpose",
    icon: Target,
    title: "Purpose",
    paragraphs: [
      "EatProtein is committed to addressing customer complaints fairly, transparently and within the timelines prescribed by applicable Indian law.",
      "This Policy applies to complaints relating to products, orders, payments, delivery, sellers, refunds, account access and Platform services.",
    ],
  },
  {
    id: "grievance-officer",
    icon: UserCog,
    title: "Grievance Officer",
    details: [
      { label: "Name", value: GRIEVANCE_OFFICER_NAME },
      { label: "Designation", value: "Grievance Officer" },
      { label: "Legal Entity", value: "Mannschaft Software Services LLP" },
      { label: "Address", value: REGISTERED_OFFICE },
      {
        label: "Email",
        value: GRIEVANCE_EMAIL,
        href: isPlaceholder(GRIEVANCE_EMAIL) ? undefined : `mailto:${GRIEVANCE_EMAIL}`,
      },
      {
        label: "Phone",
        value: GRIEVANCE_PHONE,
        href: isPlaceholder(GRIEVANCE_PHONE)
          ? undefined
          : `tel:${GRIEVANCE_PHONE.replace(/[^\d+]/g, "")}`,
      },
      { label: "Website", value: "www.eatprotein.in", href: "https://www.eatprotein.in" },
    ],
  },
  {
    id: "how-to-raise-a-complaint",
    icon: MessageSquareWarning,
    title: "How to Raise a Complaint",
    paragraphs: ["Customers may submit complaints through:"],
    list: [
      "Email to the grievance email address above.",
      "Customer support through the EatProtein app or website.",
      "The customer care phone number.",
      "Any other complaint channel displayed on the Platform.",
    ],
    note: "Please provide your name, order ID where relevant, registered contact details, a description of the issue and supporting documents if available.",
  },
  {
    id: "acknowledgement",
    icon: MailCheck,
    title: "Acknowledgement",
    paragraphs: [
      "EatProtein will acknowledge receipt of a consumer complaint within 48 hours of receipt, in accordance with applicable law.",
      "The acknowledgement will include a complaint reference number.",
      "From 1 January 2027, EatProtein will also provide the complainant with a copy of the complaint as recorded by the Grievance Officer, as required by the amended E-Commerce Rules.",
    ],
  },
  {
    id: "resolution",
    icon: CheckCircle2,
    title: "Resolution",
    paragraphs: [
      "EatProtein will endeavour to resolve complaints as quickly as reasonably possible and will redress complaints within one month from receipt, as required by applicable law.",
      "If an investigation requires information from a seller, manufacturer, delivery partner or payment provider, EatProtein may coordinate with them while keeping the customer informed.",
    ],
  },
  {
    id: "escalation",
    icon: ArrowUpCircle,
    title: "Escalation",
    paragraphs: [
      "If the customer is dissatisfied with the initial response, the complaint may be escalated to the Grievance Officer using the contact details above.",
      "Customers may also approach the appropriate consumer commission or statutory authority.",
    ],
  },
  // {
  //   id: "national-consumer-helpline",
  //   icon: Landmark,
  //   title: "National Consumer Helpline",
  //   paragraphs: ["Customers may also use the National Consumer Helpline at:"],
  //   details: [
  //     {
  //       label: "Website",
  //       value: "https://consumerhelpline.gov.in",
  //       href: "https://consumerhelpline.gov.in",
  //     },
  //     { label: "Helpline", value: "1915", href: "tel:1915" },
  //   ],
  // },
  {
    id: "records-and-monitoring",
    icon: ClipboardList,
    title: "Records and Monitoring",
    paragraphs: [
      "EatProtein will maintain appropriate complaint records, including complaint reference, date received, category, seller or order details, actions taken, communication and closure status.",
    ],
  },
  {
    id: "policy-updates",
    icon: RefreshCw,
    title: "Policy Updates",
    paragraphs: [
      "This Policy may be updated to reflect changes in applicable law or Platform operations. The latest version will be published on the EatProtein Platform.",
    ],
  },
];

export default function Grievance() {
  return (
    <PolicyPage
      badge="Customer complaints"
      titleLead="Grievance"
      titleAccent="Redressal Policy"
      intro="How to raise a complaint with EatProtein, who handles it, and the timelines we follow to acknowledge and resolve it."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, "Acknowledged within 48 hours"]}
      sections={grievanceSections}
    />
  );
}
