import PolicyPage from "../components/PolicyPage";
import {
  Target,
  Megaphone,
  MessagesSquare,
  HandHeart,
  BellOff,
  BellRing,
  UserCheck,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  FileSignature,
} from "lucide-react";

const EFFECTIVE_DATE = "14 December 2026";
const LAST_UPDATED = "14 December 2026";
const REGISTERED_OFFICE =
  "Mannschaft Infotech, 3rd Floor, Pallaki Enclave, Bapuji Nagar, Kavali, Nellore Dist-524201, Andhra Pradesh, India";

const contactInfo = [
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
    id: "purpose",
    icon: Target,
    title: "Purpose",
    paragraphs: [
      "EatProtein may send promotional and business-related communications to registered sellers to inform them about Platform opportunities, product promotions, campaigns, seller programmes and business growth initiatives.",
      "This Marketing Communications Consent explains the types of optional communications sellers may choose to receive.",
    ],
  },
  {
    id: "types-of-communications",
    icon: Megaphone,
    title: "Types of Marketing Communications",
    paragraphs: ["If the Seller provides the necessary consent, EatProtein may send:"],
    list: [
      "Promotional offers and special campaigns.",
      "New product category announcements.",
      "Seller growth programmes and business opportunities.",
      "Platform feature and service announcements of a promotional nature.",
      "Training sessions, webinars and seller events.",
      "Seasonal campaigns and festival promotions.",
      "Marketing support and advertising opportunities.",
      "Special seller incentives and partnership programmes.",
      "Other relevant EatProtein promotional updates.",
    ],
  },
  {
    id: "communication-channels",
    icon: MessagesSquare,
    title: "Communication Channels",
    paragraphs: [
      "Depending on the Seller’s preferences and applicable law, communications may be sent through:",
    ],
    list: [
      "WhatsApp messages.",
      "SMS.",
      "Email.",
      "Phone calls.",
      "Seller Dashboard notifications.",
      "Other communication channels made available by EatProtein.",
    ],
  },
  {
    id: "voluntary-consent",
    icon: HandHeart,
    title: "Voluntary Consent",
    paragraphs: [
      "Participation in marketing communications is entirely optional.",
      "The Seller may choose whether to receive promotional communications during registration or later through the Seller Dashboard.",
    ],
    note: "Refusing marketing consent will not affect the Seller’s eligibility for registration, verification, approval, activation, order fulfilment or settlements.",
  },
  {
    id: "withdrawal-of-consent",
    icon: BellOff,
    title: "Withdrawal of Consent",
    paragraphs: ["The Seller may withdraw marketing consent at any time by:"],
    list: [
      "Updating communication preferences in the Seller Dashboard.",
      "Using the unsubscribe option in an email, where available.",
      "Following the opt-out instructions in a message.",
      "Contacting EatProtein Seller Support.",
    ],
    after: [
      "After processing the withdrawal, EatProtein will stop sending the relevant optional marketing communications, subject to reasonable technical processing time and applicable law.",
    ],
  },
  {
    id: "operational-communications",
    icon: BellRing,
    title: "Important Operational Communications",
    paragraphs: [
      "Withdrawing marketing consent will not stop essential service-related communications necessary to operate the Seller account.",
      "These may include:",
    ],
    list: [
      "Registration and verification updates.",
      "Account security alerts.",
      "Order notifications.",
      "Payment and settlement updates.",
      "Refund and complaint notifications.",
      "Licence and compliance reminders.",
      "Legal and contractual notices.",
      "Important Platform service announcements.",
    ],
    note: "These communications are operational in nature and are not optional promotional messages.",
  },
  {
    id: "use-of-seller-information",
    icon: UserCheck,
    title: "Use of Seller Information",
    paragraphs: [
      "EatProtein may use the Seller’s permitted contact information and communication preferences to send marketing communications where the required consent or other lawful basis exists.",
    ],
    note: "EatProtein will not sell the Seller’s contact information to third parties for their independent marketing purposes.",
  },
  {
    id: "changes-to-this-consent",
    icon: RefreshCw,
    title: "Changes to This Consent Notice",
    paragraphs: [
      "EatProtein may revise this document from time to time.",
      "Material changes to the purposes or methods of marketing communications will be communicated appropriately, and additional consent will be obtained where required.",
    ],
  },
  {
    id: "contact",
    icon: Mail,
    title: "Contact",
    paragraphs: [
      "For marketing communication preferences or withdrawal requests, contact EatProtein Seller Support:",
    ],
    contact: contactInfo,
  },
  {
    id: "consent-statement",
    icon: FileSignature,
    title: "Seller Marketing Consent Statement",
    subsections: [
      {
        heading: "Consent Statement",
        body: "“I voluntarily agree to receive promotional and marketing communications from EatProtein through the communication channels I select. I understand that this consent is optional and that I may withdraw it at any time without affecting my seller registration or Platform access, subject to applicable law.”",
      },
    ],
    note: "Marketing Consent: Optional – Not selected by default.",
  },
];

export default function SellerMarketingConsent() {
  return (
    <PolicyPage
      badge="Seller communications"
      titleLead="Seller Marketing"
      titleAccent="Communications Consent"
      intro="The optional promotional communications EatProtein may send to registered sellers, and how to opt in or out at any time."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, "Optional consent"]}
      sections={sections}
    />
  );
}
