import PolicyPage from "../components/PolicyPage";
import {
  Handshake,
  ClipboardList,
  BadgeCheck,
  LayoutGrid,
  HeartPulse,
  IndianRupee,
  Truck,
  Wallet,
  RotateCcw,
  UserCheck,
  Lock,
  ShieldCheck,
  FileSpreadsheet,
  UserX,
  Scale,
  Copyright,
  FileSignature,
  Gavel,
  Mail,
  Phone,
  MapPin,
  Stamp,
} from "lucide-react";

const EFFECTIVE_DATE = "14 December 2026";
const LAST_UPDATED = "14 December 2026";
const OPERATOR_NAME = "Manoj Kumar Software Services LLP";
// TODO: replace with the city and district whose courts should have jurisdiction.
const JURISDICTION_CITY = "[Insert appropriate city and district]";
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
  {
    icon: MapPin,
    label: "Address",
    links: [{ value: REGISTERED_OFFICE }],
  },
];

const sellerSections = [
  {
    id: "agreement-and-purpose",
    icon: Handshake,
    title: "Agreement and Purpose",
    details: [
      { label: "Platform Operator", value: `${OPERATOR_NAME}, operating under the brand EatProtein` },
      { label: "Registered Office", value: REGISTERED_OFFICE },
    ],
    after: [
      `These Seller / Marketplace Terms and Conditions (“Agreement”) govern the relationship between ${OPERATOR_NAME}, operating under the brand EatProtein (“EatProtein”, “Platform”, “we”, “our” or “us”), and the individual or business applying to sell products through the EatProtein website or mobile application (“Seller”, “you” or “your”).`,
      "EatProtein operates an online marketplace that enables approved sellers, including restaurants, food stores, grocery stores and packaged food businesses, to offer eligible products to customers.",
      "By electronically accepting this Agreement during registration, the Seller agrees to be legally bound by these Terms and the applicable seller-specific commercial and settlement terms displayed on the Platform.",
    ],
  },
  {
    id: "online-seller-registration",
    icon: ClipboardList,
    title: "Online Seller Registration",
    paragraphs: [
      "2.1 The Seller may apply for registration through the EatProtein website or application by submitting the required registration information.",
      "2.2 Registration information may include:",
    ],
    list: [
      "Legal name and business/trade name.",
      "Business constitution and authorised representative details.",
      "Mobile number and email address.",
      "Principal business and store address.",
      "Store location and geographical coordinates, where collected.",
      "Business category and requested product categories.",
      "PAN and applicable GST registration details.",
      "FSSAI licence or registration details, where applicable.",
      "Bank account and settlement details.",
      "Product, brand and manufacturer information.",
      "Supporting documents and photographs requested by EatProtein.",
    ],
    after: [
      "2.3 The Seller authorises EatProtein to use the submitted location information for store verification, service-area determination and operational purposes. Location information may require manual confirmation.",
      "2.4 Submitting a registration application does not guarantee approval or activation.",
      "2.5 EatProtein may verify the Seller’s business, address, licences, identity, bank details and other information before approving the application.",
      "2.6 EatProtein may approve, reject, request additional information, restrict or suspend an application where necessary for verification, safety, fraud prevention or legal compliance.",
      "2.7 The Seller confirms that all information and documents submitted are accurate, genuine, current and complete.",
      "2.8 The Seller must promptly update EatProtein if any submitted information changes, including business address, ownership, contact information, licences, bank details or business status.",
    ],
  },
  {
    id: "seller-approval-and-activation",
    icon: BadgeCheck,
    title: "Seller Approval and Store Activation",
    paragraphs: [
      "3.1 The Seller account will remain in Pending Verification status until EatProtein completes its review.",
      "3.2 EatProtein may approve a Seller for specific business categories, store locations, products and service areas.",
      "3.3 Approval of a Seller does not automatically approve every product offered by that Seller.",
      "3.4 EatProtein may activate, restrict or deactivate particular products or categories based on compliance, availability, quality, customer experience and operational requirements.",
    ],
    note: "3.5 The Seller may begin accepting customer orders only after receiving activation confirmation from EatProtein.",
  },
  {
    id: "category-and-product-assignment",
    icon: LayoutGrid,
    title: "Category, Subcategory and Product Assignment",
    paragraphs: [
      "4.1 EatProtein will manage the Platform’s product catalogue, categories and subcategories.",
      "4.2 EatProtein may assign suitable categories, subcategories and products to an approved Seller based on its business type, licences, capabilities and product eligibility.",
      "4.3 Sellers may be permitted to update product-specific information, including permitted prices, stock availability, product images and other authorised details through their seller dashboard.",
      "4.4 The Seller must not independently create, publish or modify categories, subcategories or product listings unless EatProtein expressly permits such functionality.",
      "4.5 EatProtein may approve, modify, reject, suspend or remove product listings where required for legal compliance, food safety, quality or Platform standards.",
      "4.6 The Seller must not list products that it is not legally authorised or adequately equipped to supply.",
    ],
  },
  {
    id: "product-information-and-food-safety",
    icon: HeartPulse,
    title: "Product Information and Food Safety",
    paragraphs: [
      "5.1 The Seller is responsible for the legality, quality, safety, authenticity, storage, handling and fulfilment of the products supplied by it.",
      "5.2 The Seller must:",
    ],
    list: [
      "Hold and maintain applicable FSSAI licences or registrations.",
      "Comply with the Food Safety and Standards Act, 2006 and applicable rules and regulations.",
      "Maintain appropriate hygiene, storage and temperature conditions.",
      "Ensure food packaging and labelling meet applicable requirements.",
      "Provide accurate ingredients and allergen information.",
      "Provide correct nutritional information where displayed.",
      "Maintain accurate manufacturing, batch, expiry and best-before information.",
      "Comply with applicable vegetarian/non-vegetarian classification and product declarations.",
      "Avoid misleading, unauthorised or prohibited health and nutrition claims.",
      "Maintain purchase, supply and traceability records where required.",
    ],
    after: [
      "5.4 For packaged food, the Seller must provide the required product information and packaging/label details before the product is made available for purchase.",
      "5.5 EatProtein may request supporting licences, invoices, labels, test reports or other documents.",
      "5.6 The Seller must immediately inform EatProtein about any food safety concern, product recall, licence suspension, regulatory notice or other material compliance issue.",
    ],
    warning:
      "5.3 The Seller must not supply expired, counterfeit, adulterated, recalled, unsafe, prohibited or otherwise non-compliant products.",
  },
  {
    id: "pricing",
    icon: IndianRupee,
    title: "Pricing, Seller Price and Customer Price",
    paragraphs: [
      "6.1 The Seller may submit or update its permitted product supply price through the Seller Dashboard, subject to EatProtein’s pricing rules and approval process.",
      "6.2 EatProtein may display a transparent pricing breakdown to the Seller, which may include:",
    ],
    list: [
      "Seller-submitted product price.",
      "EatProtein’s applicable commission, margin or platform charges.",
      "Applicable taxes.",
      "Delivery or fulfilment charges, where relevant.",
      "Discounts or promotional adjustments.",
      "Final customer-facing price.",
    ],
    after: [
      "6.3 The Seller acknowledges that the final customer-facing price may include the Seller’s price and applicable platform charges, margins, taxes and other permitted adjustments.",
      "6.4 The Seller may update only those pricing fields that EatProtein makes available to the Seller.",
      "6.5 The Seller cannot independently alter EatProtein’s commission, platform margin, tax treatment, customer-facing pricing rules or other Platform-controlled components.",
      "6.6 EatProtein may review, approve, reject or request changes to submitted prices before publishing them to customers.",
      "6.7 The Seller must not submit artificial prices, false discounts, misleading reference prices or deceptive promotional information.",
      "6.8 Any advertised price reduction must comply with applicable laws, including requirements relating to disclosure of the prior price.",
      "6.9 The applicable seller-specific pricing, commission and settlement schedule displayed in the Seller Dashboard and accepted by the Seller will form part of this Agreement.",
      "6.10 EatProtein will provide notice of material changes to commercial terms and obtain the Seller’s acceptance where required.",
    ],
  },
  {
    id: "orders-inventory-fulfilment",
    icon: Truck,
    title: "Orders, Inventory and Fulfilment",
    paragraphs: [
      "7.1 The Seller is responsible for maintaining accurate stock and availability information.",
      "7.2 Once an order is accepted, the Seller must:",
    ],
    list: [
      "Prepare or pack the ordered products appropriately.",
      "Ensure the products match the customer’s order.",
      "Follow applicable hygiene and food safety requirements.",
      "Meet the confirmed preparation and handover timelines.",
      "Provide accurate fulfilment and invoice information.",
      "Cooperate with EatProtein and its authorised delivery partners.",
    ],
    after: [
      "7.3 The Seller must promptly inform EatProtein about stock shortages, preparation delays, cancellations, product defects or other fulfilment problems.",
      "7.4 The Seller must not accept orders that it cannot reasonably fulfil.",
      "7.5 The Seller must hand over orders only through the approved fulfilment process.",
      "7.6 Unless EatProtein expressly expands the service area, the Seller may fulfil orders only within the State in which its approved store is located.",
      "7.7 EatProtein may restrict service areas, delivery availability and order acceptance based on operational and legal requirements.",
    ],
  },
  {
    id: "payments-and-settlements",
    icon: Wallet,
    title: "Payments, Commission and Seller Settlements",
    paragraphs: [
      "8.1 Customers may make payments through payment methods enabled on the EatProtein Platform.",
      "8.2 EatProtein may collect customer payments through its authorised payment gateway and facilitate Seller settlements through an approved marketplace payment arrangement.",
      "8.3 Seller settlements will be processed according to the applicable commercial schedule and payment gateway requirements.",
      "8.4 EatProtein may deduct agreed commission, platform charges, applicable taxes, refunds, chargebacks and other lawful adjustments from amounts payable to the Seller.",
      "8.5 The Seller must provide accurate bank and payment gateway onboarding information and complete required KYC verification.",
      "8.6 Settlement timing may depend on payment gateway processing, bank verification, order completion, refunds, disputes and applicable compliance checks.",
      "8.7 EatProtein will maintain appropriate transaction and settlement records and provide relevant settlement information through the Seller Dashboard or other approved communication channels.",
      "8.8 The Seller must promptly report any settlement discrepancy through the prescribed support process.",
    ],
  },
  {
    id: "cancellations-returns-complaints",
    icon: RotateCcw,
    title: "Cancellations, Returns, Refunds and Complaints",
    paragraphs: [
      "9.1 The Seller must cooperate with EatProtein in handling cancellations, returns, replacements, refunds and customer complaints.",
      "9.2 The Seller must not refuse remedies required by applicable consumer protection laws where products are defective, deficient, spurious, misdescribed or delivered late, subject to applicable legal exceptions.",
      "9.3 Food hygiene and safety restrictions may apply to change-of-mind returns, but must not be used to defeat statutory consumer rights.",
      "9.4 The Seller must provide relevant order records, product details and supporting information when EatProtein investigates a complaint.",
      "9.5 Where a refund, replacement or other adjustment is attributable to the Seller’s breach or fulfilment failure, the applicable financial adjustment may be made in accordance with the commercial schedule and applicable law.",
      "9.6 EatProtein may take appropriate action against repeated cancellations, quality issues, misleading listings or unresolved complaints.",
    ],
  },
  {
    id: "seller-responsibilities",
    icon: UserCheck,
    title: "Seller Responsibilities and Conduct",
    subsections: [
      {
        heading: "The Seller must:",
        list: [
          "Deal fairly and honestly with customers.",
          "Supply products matching their published descriptions.",
          "Maintain all required business and food safety licences.",
          "Follow applicable tax, consumer protection and other legal requirements.",
          "Provide accurate prices, availability and product information.",
          "Cooperate with verification and compliance checks.",
          "Protect customer information.",
          "Follow EatProtein’s reasonable operational policies.",
        ],
      },
      {
        heading: "The Seller must not:",
        list: [
          "Manipulate customer reviews, ratings or orders.",
          "Publish false or misleading product information.",
          "Sell counterfeit, prohibited or unsafe products.",
          "Circumvent agreed Platform charges or payment processes.",
          "Use customer information for unauthorised marketing.",
          "Divert Platform customers to unauthorised off-platform transactions.",
          "Engage in fraudulent, abusive or discriminatory conduct.",
          "Misrepresent its identity, licences or business operations.",
        ],
      },
    ],
  },
  {
    id: "customer-data-protection",
    icon: Lock,
    title: "Customer Information and Data Protection",
    paragraphs: [
      "11.1 Customer information made available to the Seller must be used only for fulfilling the relevant order, providing customer support and meeting applicable legal obligations.",
      "11.2 The Seller must not independently use customer information for unrelated marketing, profiling, solicitation or other unauthorised purposes.",
      "11.3 The Seller must not disclose, sell, share or transfer customer information to unauthorised third parties.",
      "11.4 The Seller must maintain reasonable security measures to protect customer information.",
      "11.5 The Seller must promptly notify EatProtein of any suspected unauthorised access, disclosure, loss or misuse of customer information received through the Platform.",
      "11.6 The Seller must comply with applicable data protection laws and EatProtein’s reasonable data handling instructions.",
    ],
  },
  {
    id: "platform-rights",
    icon: ShieldCheck,
    title: "Platform Rights, Verification and Product Removal",
    paragraphs: [
      "12.1 EatProtein may verify the Seller, its store, products, licences, documents and fulfilment practices.",
      "12.2 EatProtein may suspend or remove a product listing, restrict an order, withhold activation or suspend a Seller account where reasonably necessary to address safety, fraud, legal compliance, customer complaints, payment risks or operational issues.",
      "12.3 EatProtein may update its catalogue structure, product categories, technical features and Platform policies.",
      "12.4 EatProtein may change or discontinue Platform features, subject to applicable contractual and legal obligations.",
    ],
    note: "12.5 Any action taken by EatProtein does not replace the Seller’s own statutory reporting, recall or regulatory obligations.",
  },
  {
    id: "commercial-schedule",
    icon: FileSpreadsheet,
    title: "Commission, Commercial Schedule and Changes",
    paragraphs: [
      "13.1 Seller-specific commission, platform charges, settlement timelines, delivery arrangements and other commercial terms will be displayed in the Seller Dashboard or an applicable commercial schedule.",
      "13.2 The Seller agrees that the applicable commercial schedule forms part of this Agreement once accepted electronically.",
      "13.3 EatProtein may revise its commercial terms by giving reasonable notice.",
      "13.4 Where a material change requires the Seller’s acceptance, the Seller must electronically accept the revised schedule before continuing to use the affected selling functionality.",
      "13.5 Previous versions of accepted commercial schedules may be retained for transaction records and dispute resolution.",
    ],
  },
  {
    id: "suspension-and-termination",
    icon: UserX,
    title: "Suspension and Termination",
    paragraphs: [
      "14.1 Either party may terminate the commercial relationship in accordance with the applicable notice requirements communicated by EatProtein.",
      "14.2 EatProtein may immediately suspend or terminate a Seller account where necessary to address serious food safety, fraud, regulatory, security or legal risks.",
      "14.3 EatProtein may suspend a Seller who fails to maintain required licences, verification information or operational standards.",
      "14.4 Upon termination, the Seller must stop accepting new orders through the Platform and cooperate in resolving outstanding orders, complaints, refunds and settlements.",
    ],
    note: "14.5 Termination does not remove obligations relating to previous transactions, customer complaints, confidentiality, data protection, outstanding payments or legal compliance.",
  },
  {
    id: "indemnity",
    icon: Scale,
    title: "Indemnity and Responsibility",
    paragraphs: [
      "15.1 To the extent permitted by law, the Seller will be responsible for losses, claims, penalties and reasonable costs arising from its breach of this Agreement, unlawful conduct, product defects, food safety violations, misleading product information or infringement of third-party rights.",
      "15.2 The Seller’s obligations under this clause do not remove or reduce any independent legal responsibility of EatProtein.",
      "15.3 Nothing in this Agreement excludes liability that cannot lawfully be excluded under applicable law.",
    ],
  },
  {
    id: "intellectual-property",
    icon: Copyright,
    title: "Intellectual Property and Platform Use",
    paragraphs: [
      "16.1 EatProtein retains ownership of its brand, logo, software, Platform design, technology and other intellectual property.",
      "16.2 The Seller grants EatProtein permission to use the Seller’s business name, approved logo, product images and product information for listing, promoting and operating the Seller’s store on the Platform.",
      "16.3 The Seller confirms that it has the necessary rights and permissions to provide such content.",
      "16.4 The Seller must not copy, misuse, reverse engineer or interfere with EatProtein’s Platform, technology or intellectual property.",
    ],
  },
  {
    id: "electronic-agreement",
    icon: FileSignature,
    title: "Electronic Agreement and Acceptance",
    paragraphs: [
      "17.1 This Agreement is made available electronically during Seller registration.",
      "17.2 By selecting the acceptance checkbox and clicking the relevant “Agree & Continue” or equivalent button, the Seller confirms that:",
    ],
    list: [
      "The Seller has read and understood this Agreement.",
      "The person accepting has authority to bind the Seller or business.",
      "The information submitted during registration is accurate.",
      "The Seller agrees to comply with these Terms.",
      "The Seller agrees to the applicable accepted commercial and settlement schedule.",
    ],
    after: [
      "17.3 Electronic acceptance through the Platform will constitute the Seller’s electronic acceptance of this Agreement, subject to applicable law.",
      "17.4 EatProtein may retain electronic acceptance records, including the Seller account identifier, accepted agreement version, date and time, authorised representative information and relevant technical records.",
      "17.5 A copy of the accepted Agreement and applicable commercial schedule may be made available for download or sent to the registered email address.",
      "17.6 If EatProtein materially revises this Agreement, it may require the Seller to review and electronically accept the revised version before continuing to sell through the Platform.",
    ],
    note: "17.7 The Seller’s registration application or account activation alone does not replace the explicit electronic acceptance required under this clause.",
  },
  {
    id: "governing-law",
    icon: Gavel,
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      "This Agreement is governed by the laws of India.",
      `Subject to applicable statutory rights and consumer protection remedies, courts at ${JURISDICTION_CITY}, Andhra Pradesh, will have jurisdiction over disputes arising from this Agreement.`,
    ],
  },
  {
    id: "contact-and-support",
    icon: Mail,
    title: "Contact and Support",
    paragraphs: [
      "For seller registration, verification, commercial, settlement or compliance queries, the Seller may contact EatProtein Seller Support:",
    ],
    contact: contactInfo,
  },
  {
    id: "electronic-acceptance-record",
    icon: Stamp,
    title: "Seller Electronic Acceptance Record",
    subsections: [
      {
        heading: "Information captured",
        body: "The following information will be captured through the online registration and acceptance process:",
        list: [
      "Seller Registration ID",
      "Seller Legal / Business Name",
      "Store Name",
      "Authorised Representative Name",
      "Representative Designation",
      "Registered Mobile Number",
      "Registered Email Address",
      "Agreement Version",
      "Commercial Schedule Version, where applicable",
      "Date and Time of Acceptance",
      "Electronic Acceptance Status",
      "Relevant Technical Acceptance Records",
        ],
      },
      {
        heading: "Acceptance Statement",
        body: "“I confirm that I am authorised to represent the Seller/business identified in this registration. I have read and understood the EatProtein Seller / Marketplace Terms and Conditions and agree to be bound by them, including the applicable seller-specific commercial and settlement terms accepted through the Platform.”",
      },
    ],
    note: "Electronic Acceptance: Agree & Continue",
  },
];

export default function SellerTerms() {
  return (
    <PolicyPage
      badge="Seller agreement"
      titleLead="Seller / Marketplace"
      titleAccent="Terms & Conditions"
      intro="The terms that govern restaurants, food stores, grocery stores and packaged food businesses selling through the EatProtein Platform."
      meta={[`Effective date: ${EFFECTIVE_DATE}`, `Last updated: ${LAST_UPDATED}`]}
      sections={sellerSections}
    />
  );
}
