import PolicyPage from "../components/PolicyPage";
import {
  Truck,
  MapPinned,
  IndianRupee,
  XCircle,
  Ban,
  PackageX,
  RotateCcw,
  Wallet,
  CreditCard,
  PackageSearch,
  Mail,
  Phone,
  Headphones,
} from "lucide-react";

const EFFECTIVE_DATE = "14 December 2026";
const LAST_UPDATED = "14 December 2026";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    links: [{ value: "support@eatprotein.in", href: "mailto:support@eatprotein.in" }],
  },
  {
    icon: Phone,
    label: "Phone",
    links: [{ value: "+91 7036356760", href: "tel:+917036356760" }],
  },
  {
    icon: Headphones,
    label: "Order Support",
    links: [
      { value: "+91 9440701380", href: "tel:+919440701380" },
    ],
  },
];

const shippingSections = [
  {
    id: "delivery-model",
    icon: Truck,
    title: "Delivery Model",
    paragraphs: [
      "Orders placed through EatProtein may be fulfilled by EatProtein, independent sellers or authorised third-party delivery partners.",
      "The relevant seller and delivery information will be shown in the order details wherever applicable.",
    ],
  },
  {
    id: "delivery-areas-and-timelines",
    icon: MapPinned,
    title: "Delivery Areas and Timelines",
    paragraphs: [
      "Delivery availability depends on the customer’s location, seller serviceability and product category.",
      "Estimated delivery dates and time slots are displayed during checkout or order tracking. These are estimates unless expressly stated as guaranteed.",
      "Customers will be informed of material delivery delays where reasonably possible.",
    ],
  },
  {
    id: "delivery-charges",
    icon: IndianRupee,
    title: "Delivery Charges",
    paragraphs: [
      "Applicable delivery, handling and platform charges will be displayed before the customer confirms the order.",
    ],
    note: "Any additional charge must be disclosed clearly before purchase.",
  },
  {
    id: "cancellation-by-customer",
    icon: XCircle,
    title: "Order Cancellation by Customer",
    paragraphs: [
      "Customers may request cancellation through the app or customer support.",
      "Cancellation availability may depend on the order’s fulfilment stage and product category.",
      "If an order is successfully cancelled before dispatch or fulfilment, the applicable refund will be initiated.",
    ],
    note: "Any cancellation charge must comply with applicable law and must not unfairly penalise the customer.",
  },
  {
    id: "cancellation-by-eatprotein-or-seller",
    icon: Ban,
    title: "Cancellation by EatProtein or Seller",
    paragraphs: [
      "An order may be cancelled due to stock unavailability, seller inability to fulfil, incorrect listing information, payment failure, suspected fraud or other lawful reasons.",
      "If payment has been collected, the applicable refund will be initiated through the original payment method or another lawful method agreed with the customer.",
    ],
  },
  {
    id: "reporting-an-order-issue",
    icon: PackageX,
    title: "Reporting an Order Issue",
    paragraphs: ["Please contact EatProtein promptly if you receive:"],
    list: [
      "A damaged product.",
      "An incorrect product.",
      "A missing item.",
      "An expired or apparently unsafe product.",
      "A product materially different from its description.",
      "A product with damaged or tampered packaging.",
      "An order that has not been delivered.",
    ],
    note: "Where relevant, customers may be asked to provide photographs, packaging details, batch information or other reasonable evidence to help investigate the issue.",
  },
  {
    id: "returns-and-replacements",
    icon: RotateCcw,
    title: "Returns and Replacements",
    paragraphs: [
      "For food safety and hygiene reasons, change-of-mind returns may be restricted for perishable food, opened food products, opened supplements and products requiring controlled storage.",
      "However, this restriction does not remove statutory consumer remedies.",
    ],
    note: "Where a product is defective, deficient, spurious, misdescribed or otherwise legally non-compliant, or is delivered late in circumstances covered by applicable law, the customer may be entitled to a replacement, refund or other appropriate remedy.",
  },
  {
    id: "refund-processing",
    icon: Wallet,
    title: "Refund Processing",
    paragraphs: [
      "Approved refunds will generally be initiated to the original payment method.",
      "The time taken for the amount to appear in the customer’s account may depend on the payment gateway, bank or payment provider.",
      "The customer will receive an update when the refund is initiated.",
    ],
  },
  {
    id: "failed-payments",
    icon: CreditCard,
    title: "Failed Payments",
    paragraphs: [
      "If a payment is debited but the order is not confirmed, the customer should contact support with the transaction reference.",
      "We will investigate the payment status and coordinate the applicable reversal or refund.",
    ],
  },
  {
    id: "non-delivery",
    icon: PackageSearch,
    title: "Non-Delivery",
    paragraphs: [
      "If an order is marked delivered but has not been received, the customer should report it promptly.",
      "EatProtein will investigate with the relevant seller or delivery partner and provide an appropriate resolution in accordance with applicable law.",
    ],
  },
  {
    id: "contact",
    icon: Mail,
    title: "Contact",
    paragraphs: ["For shipping, cancellation, return or refund queries:"],
    contact: contactInfo,
    note: "Nothing in this Policy limits any statutory rights available to consumers under Indian law.",
  },
];

export default function Shipping() {
  return (
    <PolicyPage
      badge="Orders & delivery"
      titleLead="Shipping, Cancellation,"
      titleAccent="Returns & Refunds"
      intro="How EatProtein orders are delivered, how cancellations and returns work, and how refunds are processed."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, `Last updated: ${LAST_UPDATED}`]}
      sections={shippingSections}
    />
  );
}
