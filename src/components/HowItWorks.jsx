// import {
//   Search,
//   ClipboardCheck,
//   Calculator,
//   ShoppingCart,
//   ArrowRight,
//   ShieldCheck,
//   Heart,
//   UsersRound,
//   MapPin,
// } from "lucide-react";

// const STEPS = [
//   {
//     icon: Search,
//     title: "Explore Foods",
//     text: "Browse high-protein\nfoods from local stores.",
//   },
//   {
//     icon: ClipboardCheck,
//     title: "Check Nutrition",
//     text: "View protein content\nand nutrition score.",
//   },
//   {
//     icon: Calculator,
//     title: "Calculate Your Need",
//     text: "Know your BMI &\ndaily protein requirement.",
//   },
//   {
//     icon: ShoppingCart,
//     title: "Order from Nearby Stores",
//     text: "Get healthy foods from\ntrusted local stores.",
//   },
// ];

// const FEATURES = [
//   {
//     icon: ShieldCheck,
//     title: "Verified Nutrition Information",
//     text: "Make informed choices\nwith nutrition intelligence.",
//     iconColor: "text-theme-primary",
//     iconBg: "bg-theme-surface-alt",
//   },
//   {
//     icon: Heart,
//     title: "Wide Food Choices",
//     text: "From everyday foods to\nspecial diets.",
//     iconColor: "text-theme-accent",
//     iconBg: "bg-theme-accent-soft",
//   },
//   {
//     icon: UsersRound,
//     title: "Supports Your Goals",
//     text: "Weight management,\nfitness, immunity and more.",
//     iconColor: "text-theme-sparkle",
//     iconBg: "bg-theme-sparkle-soft",
//   },
//   {
//     icon: MapPin,
//     title: "Local Store Network",
//     text: "Access foods from\nyour nearby stores.",
//     iconColor: "text-theme-primary",
//     iconBg: "bg-theme-surface",
//   },
// ];

// export default function HowItWorks() {
//   return (
//     <section
//       id="how-it-works"
//       className="scroll-mt-20 bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
//     >
//       <div className="mx-auto max-w-[1400px]">

//         {/* HOW EATPROTEIN WORKS */}
//         <div>
//           <h2 className="text-[28px] font-bold leading-tight tracking-tight text-theme-ink sm:text-[34px]">
//             How EatProtein <span className="text-theme-primary">Works</span>
//           </h2>

//           <p className="mt-1.5 text-sm font-medium leading-relaxed text-theme-ink-muted sm:text-base">
//             From discovery to delivery — a simple journey to better nutrition.
//           </p>

//           {/* Four-step process */}
//           <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-0">
//             {STEPS.map(({ icon: Icon, title, text }, index) => (
//               <div
//                 key={title}
//                 className="relative flex min-w-0 items-center gap-3.5"
//               >
//                 {/* Icon */}
//                 <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-theme-border/70 bg-theme-surface-alt sm:h-12 sm:w-12">
//                   <Icon
//                     size={22}
//                     strokeWidth={2}
//                     className="text-theme-primary"
//                   />
//                 </div>

//                 {/* Step content */}
//                 <div className="min-w-0 flex-1">
//                   <h3 className="text-sm font-bold leading-snug text-theme-ink sm:text-base">
//                     {index + 1}. {title}
//                   </h3>

//                   <p className="mt-1 whitespace-pre-line text-xs font-medium leading-[1.55] text-theme-ink-muted sm:text-sm">
//                     {text}
//                   </p>
//                 </div>

//                 {/* Connecting arrow */}
//                 {index < STEPS.length - 1 && (
//                   <ArrowRight
//                     size={16}
//                     strokeWidth={1.8}
//                     className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 text-theme-ink-muted/60 lg:block"
//                   />
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* WHY CHOOSE EATPROTEIN */}
//         <div className="mt-8 sm:mt-10">
//           <h2 className="text-[28px] font-bold leading-tight tracking-tight text-theme-ink sm:text-[34px]">
//             Why Choose <span className="text-theme-primary">EatProtein</span>
//           </h2>

//           {/* Feature cards */}
//           <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//             {FEATURES.map(
//               (
//                 {
//                   icon: Icon,
//                   title,
//                   text,
//                   iconColor,
//                   iconBg,
//                 },
//                 index
//               ) => (
//                 <article
//                   key={title}
//                   className="flex min-w-0 items-center gap-3.5 rounded-2xl border border-theme-border/60 bg-white px-4 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-theme-border-strong hover:shadow-md sm:px-5 sm:py-4"
//                 >
//                   {/* Feature icon */}
//                   <div
//                     className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${iconBg} sm:h-11 sm:w-11`}
//                   >
//                     <Icon
//                       size={21}
//                       strokeWidth={2}
//                       className={iconColor}
//                     />
//                   </div>

//                   {/* Feature details */}
//                   <div className="min-w-0">
//                     <h3 className="text-sm font-bold leading-snug text-theme-ink sm:text-base">
//                       {FEATURES[index].title}
//                     </h3>

//                     <p className="mt-1 whitespace-pre-line text-xs font-medium leading-[1.5] text-theme-ink-muted sm:text-sm">
//                       {text}
//                     </p>
//                   </div>
//                 </article>
//               )
//             )}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }



import {
  Search,
  ClipboardCheck,
  Calculator,
  ShoppingCart,
  ArrowRight,
} from "lucide-react";

const STEPS = [
  {
    icon: Search,
    title: "Explore Foods",
    text: "Browse high-protein\nfoods from local stores.",
  },
  {
    icon: ClipboardCheck,
    title: "Check Nutrition",
    text: "View protein content\nand nutrition score.",
  },
  {
    icon: Calculator,
    title: "Calculate Your Need",
    text: "Know your BMI &\ndaily protein requirement.",
  },
  {
    icon: ShoppingCart,
    title: "Order from Nearby Stores",
    text: "Get healthy foods from\ntrusted local stores.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-white px-4 py-8 sm:px-6 pt-0 pb-5 lg:px-8"
    >
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-[28px] font-bold leading-tight tracking-tight text-theme-ink sm:text-[34px]">
          How EatProtein{" "}
          <span className="text-theme-primary">Works</span>
        </h2>

        <p className="mt-1.5 text-sm font-medium leading-relaxed text-theme-ink-muted sm:text-base">
          From discovery to delivery — a simple journey to better nutrition.
        </p>

        {/* Four-step process */}
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-0">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className="relative flex min-w-0 items-center gap-3.5"
            >
              {/* Icon */}
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-theme-border/70 bg-theme-surface-alt sm:h-12 sm:w-12">
                <Icon
                  size={22}
                  strokeWidth={2}
                  className="text-theme-primary"
                />
              </div>

              {/* Step content */}
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold leading-snug text-theme-ink sm:text-base">
                  {index + 1}. {title}
                </h3>

                <p className="mt-1 whitespace-pre-line text-xs font-medium leading-[1.55] text-theme-ink-muted sm:text-sm">
                  {text}
                </p>
              </div>

              {/* Connecting arrow */}
              {index < STEPS.length - 1 && (
                <ArrowRight
                  size={16}
                  strokeWidth={1.8}
                  className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 text-theme-ink-muted/60 lg:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
