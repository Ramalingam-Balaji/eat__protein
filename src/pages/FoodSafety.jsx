import PolicyPage from "../components/PolicyPage";
import {
  Info,
  Calculator,
  Stethoscope,
  Dumbbell,
  Wheat,
  Baby,
  Factory,
  ShieldAlert,
  TrendingUp,
  Mail,
  Phone,
} from "lucide-react";

const EFFECTIVE_DATE = "14 December 2026";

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
];

const foodSafetySections = [
  {
    id: "general-information",
    icon: Info,
    title: "General Information",
    paragraphs: [
      "EatProtein provides access to food products, protein-rich products, nutrition-related products, nutrition information and digital health-tracking features.",
      "Information on the Platform is intended for general informational and consumer-awareness purposes.",
    ],
  },
  {
    id: "nutrition-information",
    icon: Calculator,
    title: "Nutrition Information",
    paragraphs: [
      "Nutritional values, protein quantities, calories, ingredients and other product information may be obtained from product labels, manufacturers, brand owners or sellers.",
      "Actual nutritional values may vary due to formulation, serving size, preparation method, manufacturing variation and other factors.",
    ],
    warning:
      "Customers should always check the actual product packaging and label before consumption.",
  },
  {
    id: "no-medical-advice",
    icon: Stethoscope,
    title: "No Medical Advice",
    paragraphs: [
      "EatProtein’s nutrition calculators, protein recommendations, BMI tools, meal information, articles, videos and AI-generated suggestions are not medical advice, diagnosis or treatment.",
      "They are not intended to diagnose, treat, cure or prevent any disease.",
    ],
    warning:
      "Customers with medical conditions, food allergies, pregnancy-related nutritional requirements or specific dietary needs should consult a qualified healthcare professional or registered dietitian before making significant dietary changes.",
  },
  {
    id: "protein-and-supplements",
    icon: Dumbbell,
    title: "Protein and Supplement Products",
    paragraphs: [
      "Protein products and supplements are not suitable for every individual.",
      "Customers should review ingredients, allergens, serving instructions, warnings and recommended usage before consumption.",
    ],
    note: "Do not exceed the manufacturer’s recommended usage unless advised by a qualified healthcare professional.",
  },
  {
    id: "allergens-and-dietary-preferences",
    icon: Wheat,
    title: "Allergens and Dietary Preferences",
    paragraphs: [
      "Customers are responsible for checking allergen and ingredient information before ordering or consuming products.",
      "EatProtein will display available information supplied by the seller or manufacturer. Customers should contact the seller or manufacturer if critical ingredient or allergen information is unclear.",
      "Vegetarian, non-vegetarian and other dietary labels are provided based on available product information and applicable labelling requirements.",
    ],
  },
  {
    id: "pregnancy-children-special-needs",
    icon: Baby,
    title: "Pregnancy, Children and Special Dietary Needs",
    paragraphs: [
      "Pregnant or breastfeeding individuals, children and people with specific medical or dietary needs should obtain professional guidance before using supplements or following a specialised nutrition plan.",
    ],
    note: "Family profiles and child-related nutrition features are informational tools and are not a substitute for professional assessment.",
  },
  {
    id: "seller-and-manufacturer-responsibilities",
    icon: Factory,
    title: "Seller and Manufacturer Responsibilities",
    paragraphs: [
      "The relevant seller, manufacturer or brand owner remains responsible for product safety, lawful manufacture, packaging, labelling, storage, quality and applicable licences.",
      "EatProtein may conduct verification and listing reviews, but a listing on the Platform should not be treated as a medical endorsement or an independent laboratory certification.",
    ],
  },
  {
    id: "product-complaints",
    icon: ShieldAlert,
    title: "Product Complaints and Safety Concerns",
    paragraphs: [
      "Customers should stop using a product and contact EatProtein if they suspect contamination, tampering, incorrect labelling, an undeclared allergen or another safety concern.",
      "Please provide the following where available:",
    ],
    list: [
      "Product name",
      "Seller",
      "Order number",
      "Batch number",
      "Relevant photographs",
    ],
    note: "EatProtein may suspend a listing, investigate the issue and coordinate with the seller or relevant authorities where required.",
  },
  {
    id: "no-guarantee-of-results",
    icon: TrendingUp,
    title: "No Guarantee of Individual Results",
    paragraphs: [
      "Individual nutrition, fitness and health outcomes vary. EatProtein does not guarantee a particular weight, muscle gain, fat loss, protein intake outcome or health result.",
    ],
  },
  {
    id: "contact",
    icon: Mail,
    title: "Contact",
    paragraphs: ["For product safety or nutrition information concerns:"],
    contact: contactInfo,
  },
];

export default function FoodSafety() {
  return (
    <PolicyPage
      badge="Food safety & nutrition"
      titleLead="Food Safety &"
      titleAccent="Nutrition Disclaimer"
      intro="How product information, nutrition values and health-related content on EatProtein should be understood, and what to do if you have a safety concern."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, "Not medical advice"]}
      sections={foodSafetySections}
    />
  );
}
