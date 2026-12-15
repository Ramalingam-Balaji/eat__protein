import PolicyPage from "../components/PolicyPage";
import {
  Shield,
  Database,
  Settings2,
  HeartPulse,
  Baby,
  Share2,
  Megaphone,
  Cookie,
  Lock,
  Archive,
  UserCog,
  ExternalLink,
  Globe,
  UserX,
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

const privacySections = [
  {
    id: "introduction",
    icon: Shield,
    title: "Introduction",
    details: [
      { label: "Platform Operator", value: `${OPERATOR_NAME}, operating under the brand EatProtein` },
      { label: "Registered Office", value: REGISTERED_OFFICE },
      { label: "Website", value: "www.eatprotein.in", href: "https://www.eatprotein.in" },
      {
        label: "Contact Email",
        value: "support@eatprotein.in",
        href: "mailto:support@eatprotein.in",
      },
      { label: "Contact Number", value: "+91 9440701380", href: "tel:+919440701380" },
    ],
    after: [
      "Welcome to EatProtein.",
      "EatProtein operates an online food, grocery and nutrition marketplace through its website and mobile application. Our services enable customers to discover and purchase food products, packaged foods, protein-rich products, restaurant meals and other eligible products from approved sellers.",
      "EatProtein may also provide nutrition-related features, including family profiles, protein requirement calculations, BMI-related information, food and meal tracking, nutrition awareness and other health and wellness features.",
      "This Privacy Policy explains how EatProtein collects, uses, stores, processes, shares and protects personal information when you access or use our website, mobile application and related services.",
      "By using our services, you acknowledge that you have been provided access to this Privacy Policy. Where applicable law requires consent for a particular processing activity, we will seek that consent separately.",
    ],
  },
  {
    id: "information-we-collect",
    icon: Database,
    title: "Information We Collect",
    paragraphs: [
      "Depending on the services you use, we may collect the following categories of information.",
    ],
    subsections: [
      {
        heading: "2.1 Personal and Account Information",
        list: [
          "Full name.",
          "Mobile number.",
          "Email address.",
          "Date of birth or age, where required for a selected feature.",
          "Gender, where voluntarily provided and relevant to a feature.",
          "Profile photograph, where uploaded.",
          "Account credentials and authentication identifiers.",
          "Account preferences and communication settings.",
        ],
      },
      {
        heading: "2.2 Address and Location Information",
        body: "You may choose to enter your delivery address manually where location access is not necessary.",
        list: [
          "Delivery address.",
          "City, state and PIN code.",
          "Saved addresses.",
          "GPS location, where you grant permission.",
          "Location information used to identify nearby stores and delivery availability.",
        ],
      },
      {
        heading: "2.3 Family Profile Information",
        body: "If you use EatProtein family profile features, you may provide information about family members, such as the items below. You are responsible for ensuring that you are authorised to provide another person’s information. Where information relates to children, EatProtein will apply the applicable parental consent and child-data safeguards required by law.",
        list: [
          "Name or profile name.",
          "Age or date of birth.",
          "Gender, where relevant.",
          "Profile photograph, if voluntarily uploaded.",
          "Dietary preferences.",
          "Food preferences.",
          "Nutrition and protein goals.",
          "Other information required for the selected family health feature.",
        ],
      },
      {
        heading: "2.4 Nutrition and Wellness Information",
        body: "Depending on the features you use, we may collect the items below. This information is used to provide nutrition-related features and improve the relevance of the Platform.",
        list: [
          "Height and weight.",
          "BMI-related information.",
          "Daily protein requirements and goals.",
          "Dietary preferences.",
          "Meal and food records.",
          "Food consumption information.",
          "Nutrition and wellness goals.",
          "Activity or lifestyle information voluntarily provided.",
          "Nutrition tracking history and progress.",
        ],
      },
      {
        heading: "2.5 Order and Transaction Information",
        body: "When you place an order, we may collect:",
        list: [
          "Products purchased.",
          "Seller and store details.",
          "Order value and applicable charges.",
          "Delivery address.",
          "Order status and fulfilment history.",
          "Cancellation and refund details.",
          "Customer support and complaint records.",
          "Invoice and transaction references.",
        ],
      },
      {
        heading: "2.6 Payment Information",
        body: "Payments may be processed through authorised payment gateway providers, including Razorpay or other providers integrated with EatProtein. We may receive and process payment-related information such as the items below. Your card, UPI or banking authentication credentials are handled through the applicable payment service provider. EatProtein does not intend to collect or store your banking passwords, UPI PIN or card authentication credentials.",
        list: [
          "Payment transaction ID.",
          "Payment status.",
          "Refund status.",
          "Payment method type.",
          "Relevant transaction references.",
        ],
      },
      {
        heading: "2.7 Device and Technical Information",
        body: "We may automatically collect certain technical information, including:",
        list: [
          "IP address.",
          "Device type and operating system.",
          "Application version.",
          "Browser information.",
          "Login timestamps.",
          "Session information.",
          "Crash reports and diagnostic information.",
          "Usage and interaction records.",
          "Cookies and similar technologies, where used.",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    icon: Settings2,
    title: "How We Use Your Information",
    paragraphs: ["EatProtein may use your information for the following purposes:"],
    list: [
      "Creating and managing your account.",
      "Verifying your identity and securing your account.",
      "Finding nearby stores and available products.",
      "Processing orders and payments.",
      "Coordinating delivery and fulfilment.",
      "Managing cancellations, refunds and complaints.",
      "Creating and managing family profiles.",
      "Calculating estimated nutrition and protein requirements.",
      "Providing food, nutrition and wellness-related features.",
      "Maintaining your meal and nutrition tracking history.",
      "Improving product recommendations and Platform functionality.",
      "Providing customer support.",
      "Sending essential service-related notifications.",
      "Preventing fraud and unauthorised activity.",
      "Meeting legal, tax, accounting and regulatory requirements.",
      "Sending optional promotional communications where the necessary permission or other lawful basis exists.",
    ],
    note: "We will not use personal information for unrelated purposes without an appropriate lawful basis and any required notice or consent.",
  },
  {
    id: "nutrition-disclaimer",
    icon: HeartPulse,
    title: "Nutrition and Health Information Disclaimer",
    paragraphs: [
      "EatProtein may provide nutrition-related calculations, food information, protein estimates, BMI calculations and general wellness suggestions.",
      "These features are intended for general informational and wellness purposes.",
      "They are not intended to replace medical advice, diagnosis, treatment or clinical nutritional prescriptions.",
      "Nutrition estimates may be based on information provided by users and available food composition or nutrition references. Results may vary depending on age, activity, health circumstances, dietary requirements and other factors.",
      "EatProtein does not guarantee that a particular food, product or nutrition recommendation will achieve a specific health outcome.",
    ],
    warning:
      "Users with medical conditions, pregnancy-related nutritional needs, allergies or special dietary requirements should consult an appropriately qualified healthcare or nutrition professional.",
  },
  {
    id: "family-profiles-and-children",
    icon: Baby,
    title: "Family Profiles and Children’s Information",
    paragraphs: [
      "EatProtein may allow users to create family profiles for nutrition tracking and related features.",
      "Where a parent or guardian provides information relating to a child:",
    ],
    list: [
      "The parent or guardian must have the necessary authority to provide the information.",
      "Applicable verifiable parental consent requirements will be followed.",
      "Information will be used only for disclosed and permitted purposes.",
      "Appropriate access restrictions will be implemented.",
      "Child information will not be used for prohibited targeted advertising or behavioural monitoring.",
      "Parents or guardians may submit applicable access, correction or deletion requests.",
    ],
    note: "EatProtein will apply child-data safeguards required under applicable Indian data protection law.",
  },
  {
    id: "sharing-of-information",
    icon: Share2,
    title: "Sharing of Information",
    paragraphs: [
      "EatProtein may share relevant information with authorised service providers and other parties where necessary for providing services or meeting legal obligations.",
      "These may include:",
    ],
    subsections: [
      {
        heading: "A. Sellers and Restaurants",
        body: "Relevant order information, including customer name, delivery address, contact information and order details, may be shared with the relevant seller to prepare and fulfil an order.",
      },
      {
        heading: "B. Delivery Partners",
        body: "Relevant information may be shared with delivery partners to complete deliveries and provide delivery-related support.",
      },
      {
        heading: "C. Payment Gateway Providers",
        body: "Payment-related information may be processed by authorised payment gateway and banking partners to process payments, refunds and settlements.",
      },
      {
        heading: "D. Technology and Cloud Service Providers",
        body: "Information may be processed by hosting, database, security, analytics, authentication and communication service providers engaged by EatProtein.",
      },
      {
        heading: "E. Customer Support Providers",
        body: "Relevant information may be shared with authorised support personnel to resolve queries, complaints and disputes.",
      },
      {
        heading: "F. Legal and Regulatory Authorities",
        body: "Information may be disclosed where required by applicable law, court orders, regulatory requests or lawful government directions.",
      },
    ],
    note: "We will take reasonable steps to ensure that information shared with service providers is limited to what is necessary for the relevant purpose and subject to appropriate safeguards.",
  },
  {
    id: "marketing-communications",
    icon: Megaphone,
    title: "Marketing and Promotional Communications",
    paragraphs: ["EatProtein may send promotional communications about:"],
    list: [
      "New products and stores.",
      "Special offers and discounts.",
      "Protein and nutrition awareness.",
      "Promotional campaigns.",
      "Events and programmes.",
      "New Platform features.",
      "Other EatProtein services.",
    ],
    after: [
      "Where required, we will seek your consent or provide appropriate communication preferences.",
      "You may unsubscribe or withdraw marketing consent using the available communication preferences or unsubscribe instructions.",
    ],
    note: "Withdrawing promotional consent will not stop essential service communications, including order updates, payment notifications, security alerts and important legal notices.",
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "Cookies and Similar Technologies",
    paragraphs: [
      "EatProtein may use cookies, application identifiers and similar technologies to:",
    ],
    list: [
      "Maintain login sessions.",
      "Improve Platform functionality.",
      "Remember preferences.",
      "Analyse usage and performance.",
      "Protect against fraud and misuse.",
      "Improve user experience.",
    ],
    after: [
      "Where required, appropriate notices and choices will be provided for non-essential cookies and tracking technologies.",
      "You may also manage certain cookie settings through your browser or device settings.",
    ],
  },
  {
    id: "data-security",
    icon: Lock,
    title: "Data Security",
    paragraphs: [
      "EatProtein takes reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.",
      "Security measures may include:",
    ],
    list: [
      "Secure data transmission.",
      "Encryption where appropriate.",
      "Role-based access controls.",
      "Authentication and access management.",
      "Monitoring and audit logs.",
      "Secure cloud infrastructure.",
      "Backup and recovery procedures.",
      "Vendor and service-provider security controls.",
      "Incident response procedures.",
    ],
    after: [
      "However, no electronic transmission or storage system can guarantee absolute security.",
    ],
    note: "Users should maintain the confidentiality of their account credentials and immediately report suspected unauthorised account access.",
  },
  {
    id: "data-retention",
    icon: Archive,
    title: "Data Retention",
    paragraphs: [
      "EatProtein will retain personal information only for as long as reasonably necessary for the purposes described in this Policy, including:",
    ],
    list: [
      "Account and service operations.",
      "Order and payment records.",
      "Customer support.",
      "Nutrition tracking features.",
      "Legal and regulatory compliance.",
      "Tax and accounting requirements.",
      "Fraud prevention.",
      "Dispute resolution.",
    ],
    after: [
      "Where information is no longer required, EatProtein will take appropriate steps to delete or anonymise it, subject to applicable legal retention requirements and permitted exceptions.",
    ],
    note: "Account deletion may not immediately remove transaction records that must be retained under applicable law.",
  },
  {
    id: "your-rights",
    icon: UserCog,
    title: "Your Privacy Rights",
    paragraphs: [
      "Subject to applicable Indian law, you may have rights relating to your personal information, including:",
    ],
    list: [
      "Requesting information about personal data processing.",
      "Requesting access to relevant personal information.",
      "Requesting correction or updating of inaccurate information.",
      "Requesting erasure where legally applicable.",
      "Withdrawing consent where processing is based on consent.",
      "Raising a grievance regarding personal data processing.",
      "Nominating another person to exercise applicable rights in accordance with law.",
    ],
    after: [
      "Requests may be submitted using the contact details provided in this Policy.",
      "EatProtein will respond within applicable legal timelines.",
    ],
  },
  {
    id: "third-party-services",
    icon: ExternalLink,
    title: "Third-Party Websites and Services",
    paragraphs: [
      "Our website or application may contain links or integrations with third-party websites and services.",
      "These may include payment gateways, delivery partners, social media platforms and other service providers.",
      "EatProtein is not responsible for the independent privacy practices of third-party websites that it does not operate.",
      "Users should review the relevant third-party privacy policies before providing information directly to those services.",
    ],
  },
  {
    id: "international-processing",
    icon: Globe,
    title: "International Processing",
    paragraphs: [
      "Some technology or service providers may process information using infrastructure located outside India.",
      "Where personal information is transferred or processed outside India, EatProtein will follow applicable Indian legal requirements and restrictions relating to such transfers.",
    ],
  },
  {
    id: "account-deletion",
    icon: UserX,
    title: "Account Deletion and Privacy Requests",
    paragraphs: [
      "Users may contact EatProtein to request account closure, deletion of eligible personal information, correction of information or withdrawal of applicable consent.",
      "Where an account deletion feature is provided in the application, users may also submit requests through that feature.",
    ],
    note: "Certain records may be retained where required for legal compliance, transaction reconciliation, fraud prevention or dispute resolution.",
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "EatProtein may update this Privacy Policy to reflect changes in its services, technology, business practices or applicable law.",
      "The revised Policy will be published on our website or application with an updated Last Updated date.",
      "Where required, users will receive appropriate notice or be asked to provide fresh consent for material changes in processing purposes.",
    ],
  },
  {
    id: "privacy-grievance-contact",
    icon: Mail,
    title: "Privacy Grievance and Contact Details",
    paragraphs: [
      "For questions, privacy requests, complaints or concerns relating to personal information, please contact EatProtein Privacy / Grievance Contact:",
    ],
    contact: contactInfo,
    after: ["Users may submit privacy-related grievances through the above contact details."],
    note: "EatProtein will acknowledge and address grievances within the timelines prescribed by applicable law.",
  },
  {
    id: "applicable-law",
    icon: Scale,
    title: "Applicable Law",
    paragraphs: [
      "This Privacy Policy is governed by applicable laws of India, including the Digital Personal Data Protection Act, 2023, the rules and regulations applicable to the relevant processing activities, and other applicable information technology and consumer protection laws.",
      "The applicable provisions and commencement dates will be followed as they come into force.",
    ],
  },
];

export default function Privacy() {
  return (
    <PolicyPage
      badge="Your privacy matters"
      titleLead="Privacy"
      titleAccent="Policy"
      intro="How EatProtein collects, uses, shares and protects your personal information when you use our website, mobile application and services."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, `Last updated: ${LAST_UPDATED}`]}
      sections={privacySections}
    />
  );
}
