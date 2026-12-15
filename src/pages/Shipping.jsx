import PolicyPage from "../components/PolicyPage";
import {
  Headphones,
  IndianRupee,
  Mail,
  MapPinned,
  PackageSearch,
  Phone,
  Truck,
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
    id: "non-delivery",
    icon: PackageSearch,
    title: "Non-Delivery",
    paragraphs: [
      "If an order is marked delivered but has not been received, the customer should report it promptly.",
      "EatProtein will investigate with the relevant seller or delivery partner and provide an appropriate resolution in accordance with applicable law.",
    ],
    note: "For order cancellations, returns, replacements and refunds, please see our Cancellation, Returns & Refunds Policy.",
  },
  {
    id: "contact",
    icon: Mail,
    title: "Contact",
    paragraphs: ["For shipping and delivery queries:"],
    contact: contactInfo,
    note: "Nothing in this Policy limits any statutory rights available to consumers under Indian law.",
  },
];

export default function Shipping() {
  return (
    <PolicyPage
      badge="Orders & delivery"
      titleLead="Shipping"
      titleAccent="Policy"
      intro="How EatProtein orders are delivered, where we deliver, delivery charges and what happens if an order does not arrive."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, `Last updated: ${LAST_UPDATED}`]}
      sections={shippingSections}
    />
  );
}
