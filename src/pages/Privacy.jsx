import PolicyPage from "../components/PolicyPage";
import {
  Shield,
  UserCog,
  Database,
  Send,
  Share2,
  Lock,
  Cookie,
  ExternalLink,
  Baby,
  RefreshCw,
} from "lucide-react";

const privacySections = [
  {
    id: "introduction",
    icon: Shield,
    title: "Introduction",
    paragraphs: [
      'Eat Protein ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by Eat Protein when you use our website, mobile application, and services.',
      "By using our services, you agree to the collection and use of information in accordance with this policy. We believe in transparency and want you to fully understand how your data is handled at every step of your journey with us.",
    ],
  },
  {
    id: "information-we-collect",
    icon: Database,
    title: "Information We Collect",
    paragraphs: [
      "We collect information to provide and improve our services. The types of data we gather are categorized below to help you understand exactly what we collect and why.",
    ],
    subsections: [
      {
        heading: "2.1 Personal Information",
        body: "We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us. This may include:",
        list: [
          "Name, email address, and phone number",
          "Billing and shipping addresses",
          "Payment information (processed securely)",
          "Dietary preferences and health goals",
          "Customer service communications",
        ],
      },
      {
        heading: "2.2 Automatically Collected Information",
        body: "We automatically collect certain information when you use our services:",
        list: [
          "Device information and identifiers",
          "IP address and location data",
          "Usage patterns and preferences",
          "Cookies and similar tracking technologies",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    icon: Send,
    title: "How We Use Your Information",
    paragraphs: [
      "We use the information we collect to deliver a seamless, personalized experience and to operate our business responsibly. The data we gather helps us serve you better and keep our platform safe.",
    ],
    list: [
      "Process and fulfill your orders",
      "Provide customer support and respond to inquiries",
      "Personalize your experience and recommendations",
      "Send marketing communications (with your consent)",
      "Improve our products and services",
      "Detect and prevent fraud or security issues",
      "Comply with legal obligations",
    ],
    note: "Marketing Communications: You can opt out of marketing emails at any time by clicking the unsubscribe link or contacting us directly.",
  },
  {
    id: "information-sharing",
    icon: Share2,
    title: "Information Sharing and Disclosure",
    paragraphs: [
      "We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances. We only share data when it is necessary to deliver our services or meet legal requirements.",
    ],
    list: [
      "Service Providers: We may share information with trusted third-party service providers who help us operate our business",
      "Legal Requirements: When required by law or to protect our rights and safety",
      "Business Transfers: In connection with a merger, acquisition, or sale of assets",
      "With Your Consent: When you explicitly agree to share information",
    ],
  },
  {
    id: "data-security",
    icon: Lock,
    title: "Data Security",
    paragraphs: [
      "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Your trust matters to us, and we treat data protection as a top priority.",
    ],
    list: [
      "SSL encryption for data transmission",
      "Secure data storage and access controls",
      "Regular security assessments and updates",
      "Employee training on data protection",
    ],
    note: "However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.",
  },
  {
    id: "your-rights",
    icon: UserCog,
    title: "Your Rights and Choices",
    paragraphs: [
      "You have certain rights regarding your personal information. We are committed to helping you exercise these rights easily and transparently.",
    ],
    list: [
      "Access: Request access to your personal information",
      "Correction: Request correction of inaccurate information",
      "Deletion: Request deletion of your personal information",
      "Data Portability: Request a copy of your data in a portable format",
      "Opt-out: Unsubscribe from marketing communications",
    ],
    note: "To exercise these rights, please contact us using the information provided below.",
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "Cookies and Tracking Technologies",
    paragraphs: [
      "We use cookies and similar technologies to enhance your experience, analyze usage patterns, and deliver personalized content. You can control cookie preferences through your browser settings.",
      "Types of cookies we use include essential cookies, performance cookies, and marketing cookies. For more details, please see our Cookie Policy.",
    ],
  },
  {
    id: "third-party-links",
    icon: ExternalLink,
    title: "Third-Party Links",
    paragraphs: [
      "Our services may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies before providing any information.",
    ],
  },
  {
    id: "childrens-privacy",
    icon: Baby,
    title: "Children's Privacy",
    paragraphs: [
      "Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13. If you are a parent and believe your child has provided us with personal information, please contact us.",
    ],
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "Changes to This Privacy Policy",
    paragraphs: [
      'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. Your continued use of our services after any changes constitutes acceptance of the updated policy.',
    ],
  },
];

export default function Privacy() {
  return (
    <PolicyPage
      badge="Your privacy matters"
      titleLead="Privacy"
      titleAccent="Policy"
      intro="Your privacy is important to us. This policy explains how we collect, use, and protect your information when you use Eat Protein services."
      meta={["Transparent practices", "Last updated: December 2024"]}
      sections={privacySections}
    />
  );
}
