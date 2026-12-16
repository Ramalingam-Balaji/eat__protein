// import {
//   ArrowRight,
//   BarChart3,
//   Heart,
//   Leaf,
// } from "lucide-react";

// import {
//   LuUserRound,
//   LuBaby,
// } from "react-icons/lu";

// import { GiWeightLiftingUp } from "react-icons/gi";
// import { MdPregnantWoman } from "react-icons/md";
// import { FaPersonBreastfeeding } from "react-icons/fa6";
// import {
//   FaChild,
//   FaFemale,
// } from "react-icons/fa";

// import { useState } from "react";

// import { ACTIVITY_LEVELS, PROFILES } from "../data/homeData";
// import SectionTag from "./SectionTag";

// // --------------------------------
// // PROFILE ICONS - REACT ICONS
// // --------------------------------
// const PROFILE_ICONS = {
//   Adult: LuUserRound,
//   Kid: LuBaby,
//   "Pregnant Woman": MdPregnantWoman,
//   "Feeding Mother": FaPersonBreastfeeding,
//   Bodybuilder: GiWeightLiftingUp,
// };

// // --------------------------------
// // KID GENDER ICONS - REACT ICONS
// // --------------------------------
// const GENDER_ICONS = {
//   Boy: FaChild,
//   Girl: FaFemale,
// };

// export default function ProteinCalculator() {
//   // --------------------------------
//   // FORM STATES
//   // --------------------------------
//   const [profile, setProfile] = useState("Adult");
//   const [age, setAge] = useState(25);

//   const [heightUnit, setHeightUnit] = useState("cm");
//   const [height, setHeight] = useState(170);

//   const [weightUnit, setWeightUnit] = useState("kg");
//   const [weight, setWeight] = useState(20);

//   const [gender, setGender] = useState("Boy");

//   const [activity] = useState(
//     ACTIVITY_LEVELS?.[2]?.label ||
//       ACTIVITY_LEVELS?.[0]?.label ||
//       ""
//   );

//   // --------------------------------
//   // RESULT STATE
//   // --------------------------------
//   const [result, setResult] = useState({
//     bmi: "--",
//     protein: "--",
//     status: "",
//     calculated: false,
//   });

//   // --------------------------------
//   // HELPERS
//   // --------------------------------
//   const showValidationMessage = (message) => {
//     alert(message);
//   };

//   const getProfileAgeMessage = (selectedProfile, ageValue) => {
//     const adultProfiles = [
//       "Adult",
//       "Pregnant Woman",
//       "Feeding Mother",
//       "Bodybuilder",
//     ];

//     if (adultProfiles.includes(selectedProfile) && ageValue < 20) {
//       return `For the ${selectedProfile} profile, age must be 20 years or above.`;
//     }

//     if (selectedProfile === "Kid" && ageValue > 19) {
//       return "For the Kid profile, age must be 19 years or below.";
//     }

//     return "";
//   };

//   const getHeightCm = () => {
//     const value = Number(height);

//     if (heightUnit === "cm") {
//       return value;
//     }

//     return value * 30.48;
//   };

//   const getWeightKg = () => {
//     const value = Number(weight);

//     if (weightUnit === "kg") {
//       return value;
//     }

//     return value * 0.45359237;
//   };

//   const validateForm = () => {
//     const ageValue = Number(age);
//     const heightValue = Number(height);
//     const weightValue = Number(weight);

//     if (
//       !Number.isFinite(ageValue) ||
//       ageValue < 0 ||
//       ageValue > 100
//     ) {
//       showValidationMessage("Please select a valid age.");
//       return false;
//     }

//     const ageMessage = getProfileAgeMessage(profile, ageValue);

//     if (ageMessage) {
//       showValidationMessage(ageMessage);
//       return false;
//     }

//     if (!Number.isFinite(heightValue) || heightValue <= 0) {
//       showValidationMessage("Please enter a valid height.");
//       return false;
//     }

//     if (
//       heightUnit === "cm" &&
//       (heightValue < 50 || heightValue > 249)
//     ) {
//       showValidationMessage("Height must be between 50 and 249 cm.");
//       return false;
//     }

//     if (
//       heightUnit === "ft" &&
//       (heightValue < 2 || heightValue > 11.9)
//     ) {
//       showValidationMessage("Height must be between 2 and 11.9 ft.");
//       return false;
//     }

//     if (!Number.isFinite(weightValue) || weightValue <= 0) {
//       showValidationMessage("Please enter a valid weight.");
//       return false;
//     }

//     if (
//       weightUnit === "kg" &&
//       (weightValue < 10 || weightValue > 209)
//     ) {
//       showValidationMessage("Weight must be between 10 and 209 kg.");
//       return false;
//     }

//     if (
//       weightUnit === "lb" &&
//       (weightValue < 20 || weightValue > 419)
//     ) {
//       showValidationMessage("Weight must be between 20 and 419 lb.");
//       return false;
//     }

//     return true;
//   };

//   // --------------------------------
//   // CALCULATE RESULTS
//   // --------------------------------
//   const handleCalculate = () => {
//     if (!validateForm()) return;

//     const heightCm = getHeightCm();
//     const weightKg = getWeightKg();

//     if (!heightCm || !weightKg) {
//       showValidationMessage("Please enter valid height and weight.");
//       return;
//     }

//     const heightM = heightCm / 100;
//     const bmi = weightKg / (heightM * heightM);

//     let status = "";

//     if (bmi < 18.5) {
//       status = "Underweight";
//     } else if (bmi < 25) {
//       status = "Normal";
//     } else if (bmi < 30) {
//       status = "Overweight";
//     } else {
//       status = "High";
//     }

//     const activityData = ACTIVITY_LEVELS?.find(
//       (item) => item.label === activity
//     );

//     const profileProteinFactors = {
//       Adult: 0.8,
//       Kid: 2,
//       "Pregnant Woman": 1.5,
//       "Feeding Mother": 1.5,
//       Bodybuilder: 1.7,
//     };

//     const profileFactor = profileProteinFactors[profile] ?? 1;

//     const protein = Math.max(
//       1,
//       Math.round(weightKg * profileFactor)
//     );

//     setResult({
//       bmi: bmi.toFixed(1),
//       protein,
//       status,
//       calculated: true,
//     });
//   };

//   // --------------------------------
//   // PROFILE CHANGE
//   // --------------------------------
//   const handleProfileChange = (item) => {
//     setProfile(item);

//     setResult({
//       bmi: "--",
//       protein: "--",
//       status: "",
//       calculated: false,
//     });
//   };

//   // --------------------------------
//   // HEIGHT UNIT CHANGE
//   // --------------------------------
//   const handleHeightUnitChange = () => {
//     if (heightUnit === "cm") {
//       const feetValue = Number(height) / 30.48;

//       setHeight(Number(feetValue.toFixed(1)));
//       setHeightUnit("ft");
//     } else {
//       const cmValue = Number(height) * 30.48;

//       setHeight(Math.round(cmValue));
//       setHeightUnit("cm");
//     }

//     setResult((prev) => ({
//       ...prev,
//       calculated: false,
//     }));
//   };

//   // --------------------------------
//   // WEIGHT UNIT CHANGE
//   // --------------------------------
//   const handleWeightUnitChange = () => {
//     if (weightUnit === "kg") {
//       const lbValue = Number(weight) / 0.45359237;

//       setWeight(Math.round(lbValue));
//       setWeightUnit("lb");
//     } else {
//       const kgValue = Number(weight) * 0.45359237;

//       setWeight(Math.round(kgValue));
//       setWeightUnit("kg");
//     }

//     setResult((prev) => ({
//       ...prev,
//       calculated: false,
//     }));
//   };

//   return (
//     <section
//       id="calculator"
//       className="scroll-mt-20 bg-white px-3 py-6 sm:px-5 sm:py-8"
//     >
//       <div
//         className="
//           mx-auto w-full max-w-[1450px] rounded-2xl
//           bg-gradient-to-r from-[#f0faea] to-[#edf9e9]
//           p-4 shadow-soft sm:p-6 lg:p-8
//         "
//       >
//         <div
//           className="
//             grid grid-cols-1 items-center gap-6
//             lg:grid-cols-[39%_61%] lg:gap-7
//           "
//         >
//           {/* LEFT CONTENT */}
//           <div className="min-w-0">
//             <SectionTag>
//               Personalized Nutrition Insights
//             </SectionTag>

//             <h2
//               className="
//                 mt-4 text-[27px] font-black leading-[1.08]
//                 tracking-tight text-protein-dark sm:text-[31px]
//               "
//             >
//               Know Your Protein Need
//               <br />
//               &amp; BMI in Seconds
//             </h2>

//             <p
//               className="
//                 mt-3 max-w-[430px] text-[15px]
//                 leading-5 text-slate-600 sm:text-sm
//               "
//             >
//               Get personalized results based on your age,
//               lifestyle and goals. One simple calculator
//               for everyone.
//             </p>

//             <div
//               className="
//                 mt-5 grid grid-cols-4 gap-1
//                 sm:mt-6 sm:gap-2
//               "
//             >
//               {[
//                 [LuUserRound, "Understand", "Your Body"],
//                 [Leaf, "Know Protein", "Requirement"],
//                 [BarChart3, "Get Your BMI", ""],
//                 [Heart, "Make Better", "Food Choices"],
//               ].map(([Icon, title, subtitle]) => (
//                 <div key={title} className="min-w-0 text-center">
//                   <div
//                     className="
//                       mx-auto grid h-9 w-9 place-items-center
//                       rounded-full bg-white text-protein-green
//                       shadow-sm sm:h-11 sm:w-11
//                     "
//                   >
//                     <Icon
//                       size={22}
//                       className="sm:h-[21px] sm:w-[21px]"
//                     />
//                   </div>

//                   <p
//                     className="
//                       mt-2 text-[12px] semibold
//                       leading-3 text-slate-700
//                     "
//                   >
//                     {title}
//                   </p>

//                   {subtitle && (
//                     <p
//                       className="
//                         text-[10px] semibold leading-3
//                         text-slate-700 sm:text-[12px]
//                       "
//                     >
//                       {subtitle}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* CALCULATOR CARD */}
//           <div
//             className="
//               mx-auto w-full max-w-[560px]
//               rounded-2xl bg-white p-2.5
//               shadow-card sm:p-3
//             "
//           >
//             {/* PROFILE TABS */}
//             <div className="flex items-start justify-center gap-2 pb-3 sm:gap-3">
//               {PROFILES.map((item) => {
//                 const Icon = PROFILE_ICONS[item] || LuUserRound;
//                 const selected = profile === item;

//                 return (
//                   <button
//                     key={item}
//                     type="button"
//                     onClick={() => handleProfileChange(item)}
//                     aria-label={item}
//                     aria-pressed={selected}
//                     className="
//                       group flex min-w-0 flex-1
//                       flex-col items-center gap-1.5
//                     "
//                   >
//                     <span
//                       className={`
//                         grid h-11 w-11 place-items-center
//                         rounded-xl border transition-all duration-200
//                         sm:h-12 sm:w-12
//                         ${
//                           selected
//                             ? "border-protein-green bg-protein-green text-white shadow-md"
//                             : "border-slate-200 bg-white text-protein-green hover:border-protein-green hover:bg-green-50"
//                         }
//                       `}
//                     >
//                       <Icon size={23} />
//                     </span>

//                     <span
//                       className={`
//                         max-w-full text-center text-[9px]
//                         font-semibold leading-tight sm:text-[12px]
//                         ${
//                           selected
//                             ? "text-protein-dark"
//                             : "text-slate-600"
//                         }
//                       `}
//                     >
//                       {item}
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>

//             {/* KID GENDER */}
//             {profile === "Kid" && (
//               <div className="mt-3">
//                 <p className="mb-3 text-sm font-bold text-slate-800">
//                   Select Gender
//                 </p>

//                 <div className="grid grid-cols-2 gap-3">
//                   {["Boy", "Girl"].map((item) => {
//                     const selected = gender === item;
//                     const Icon = GENDER_ICONS[item];

//                     return (
//                       <button
//                         key={item}
//                         type="button"
//                         onClick={() => {
//                           setGender(item);

//                           setResult((prev) => ({
//                             ...prev,
//                             calculated: false,
//                           }));
//                         }}
//                         aria-pressed={selected}
//                         className="
//                           flex flex-col items-center gap-2
//                           rounded-xl border border-slate-100
//                           bg-white p-3 transition-all
//                           hover:border-green-300 hover:bg-green-50
//                         "
//                       >
//                         <span
//                           className={`
//                             grid h-10 w-10 place-items-center
//                             rounded-full border transition-all duration-200
//                             ${
//                               selected
//                                 ? "border-protein-green bg-green-50 text-protein-green shadow-sm"
//                                 : "border-slate-200 bg-white text-protein-green"
//                             }
//                           `}
//                         >
//                           <Icon size={24} />
//                         </span>

//                         <span
//                           className={`
//                             text-sm font-bold
//                             ${
//                               selected
//                                 ? "text-protein-dark"
//                                 : "text-slate-600"
//                             }
//                           `}
//                         >
//                           {item}
//                         </span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             {/* AGE */}
//             <div className="mt-2 rounded-xl border border-slate-100 bg-white p-2.5 shadow-sm">
//               <label className="block text-xs font-medium text-slate-500">
//                 Age (YRS)

//                 <select
//                   value={age}
//                   onChange={(e) => {
//                     setAge(Number(e.target.value));

//                     setResult((prev) => ({
//                       ...prev,
//                       calculated: false,
//                     }));
//                   }}
//                   className="
//                     mt-1.5 h-9 w-full rounded-lg
//                     border-0 bg-slate-100 px-2.5
//                     text-sm font-medium text-slate-800
//                     outline-none focus:ring-2 focus:ring-green-400
//                   "
//                 >
//                   {Array.from({ length: 101 }, (_, index) => index).map(
//                     (value) => (
//                       <option key={value} value={value}>
//                         {value} years
//                       </option>
//                     )
//                   )}
//                 </select>
//               </label>
//             </div>

//             {/* HEIGHT, WEIGHT, BMI AND DAILY PROTEIN */}
//             <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
//               {/* HEIGHT */}
//               <div className="min-w-0 rounded-xl border border-slate-100 bg-white p-2 shadow-sm">
//                 <div className="flex min-h-6 items-center">
//                   <span className="text-xs font-semibold text-slate-600">
//                     Height
//                   </span>
//                 </div>

//                 <input
//                   type="number"
//                   min={heightUnit === "cm" ? 50 : 2}
//                   max={heightUnit === "cm" ? 249 : 11.9}
//                   step={heightUnit === "cm" ? 1 : 0.1}
//                   value={height}
//                   onChange={(e) => {
//                     setHeight(e.target.value);

//                     setResult((prev) => ({
//                       ...prev,
//                       calculated: false,
//                     }));
//                   }}
//                   className="
//                     mt-1.5 h-9 w-full min-w-0 rounded-lg
//                     bg-slate-100 px-2 text-sm text-slate-800
//                     outline-none focus:ring-2 focus:ring-green-400
//                   "
//                 />

//                 <div className="mt-2 flex items-center rounded-lg bg-slate-100 p-0.5">
//                   <button
//                     type="button"
//                     onClick={() => {
//                       if (heightUnit !== "cm") {
//                         handleHeightUnitChange();
//                       }
//                     }}
//                     className={`
//                       flex-1 rounded-md py-1.5 text-xs font-bold
//                       ${
//                         heightUnit === "cm"
//                           ? "bg-white text-protein-green shadow-sm"
//                           : "text-slate-500"
//                       }
//                     `}
//                   >
//                     CM
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       if (heightUnit !== "ft") {
//                         handleHeightUnitChange();
//                       }
//                     }}
//                     className={`
//                       flex-1 rounded-md py-1.5 text-xs font-bold
//                       ${
//                         heightUnit === "ft"
//                           ? "bg-white text-protein-green shadow-sm"
//                           : "text-slate-500"
//                       }
//                     `}
//                   >
//                     FT
//                   </button>
//                 </div>
//               </div>

//               {/* WEIGHT */}
//               <div className="min-w-0 rounded-xl border border-slate-100 bg-white p-2 shadow-sm">
//                 <div className="flex min-h-6 items-center">
//                   <span className="text-xs font-semibold text-slate-600">
//                     Weight
//                   </span>
//                 </div>

//                 <input
//                   type="number"
//                   min={weightUnit === "kg" ? 10 : 20}
//                   max={weightUnit === "kg" ? 209 : 419}
//                   step="1"
//                   value={weight}
//                   onChange={(e) => {
//                     setWeight(e.target.value);

//                     setResult((prev) => ({
//                       ...prev,
//                       calculated: false,
//                     }));
//                   }}
//                   className="
//                     mt-1.5 h-9 w-full min-w-0 rounded-lg
//                     bg-slate-100 px-2 text-sm text-slate-800
//                     outline-none focus:ring-2 focus:ring-green-400
//                   "
//                 />

//                 <div className="mt-2 flex items-center rounded-lg bg-slate-100 p-0.5">
//                   <button
//                     type="button"
//                     onClick={() => {
//                       if (weightUnit !== "kg") {
//                         handleWeightUnitChange();
//                       }
//                     }}
//                     className={`
//                       flex-1 rounded-md py-1.5 text-xs font-bold
//                       ${
//                         weightUnit === "kg"
//                           ? "bg-white text-protein-green shadow-sm"
//                           : "text-slate-500"
//                       }
//                     `}
//                   >
//                     KG
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => {
//                       if (weightUnit !== "lb") {
//                         handleWeightUnitChange();
//                       }
//                     }}
//                     className={`
//                       flex-1 rounded-md py-1.5 text-xs font-bold
//                       ${
//                         weightUnit === "lb"
//                           ? "bg-white text-protein-green shadow-sm"
//                           : "text-slate-500"
//                       }
//                     `}
//                   >
//                     LB
//                   </button>
//                 </div>
//               </div>

//               {/* BMI */}
//               <div className="flex min-h-[125px] min-w-0 flex-col items-center rounded-xl border border-slate-100 bg-white p-2 text-center shadow-sm">
//                 <div className="flex min-h-6 items-center justify-center text-blue-500">
//                   <BarChart3 size={19} />
//                 </div>

//                 <p className="mt-1.5 text-xs font-semibold text-slate-600">
//                   Your BMI
//                 </p>

//                 <p className="mt-2 text-2xl font-black text-blue-600">
//                   {result.bmi}
//                 </p>

//                 <span
//                   className={`
//                     mt-1.5 rounded-full px-2 py-1 text-[10px] font-bold
//                     ${
//                       result.calculated
//                         ? "bg-blue-50 text-blue-600"
//                         : "bg-slate-100 text-slate-400"
//                     }
//                   `}
//                 >
//                   {result.calculated ? result.status : "--"}
//                 </span>
//               </div>

//               {/* DAILY PROTEIN */}
//               <div className="flex min-h-[125px] min-w-0 flex-col items-center rounded-xl border border-slate-100 bg-white p-2 text-center shadow-sm">
//                 <div className="flex min-h-6 items-center justify-center text-protein-green">
//                   <Heart size={19} />
//                 </div>

//                 <p className="mt-1.5 text-xs font-semibold text-slate-600">
//                   Daily Protein
//                 </p>

//                 <p className="mt-2 text-2xl font-black text-protein-green">
//                   {result.calculated ? `${result.protein}g` : "--"}
//                 </p>

//                 <p className="mt-1 text-[11px] leading-3 text-slate-400">
//                   Recommended daily need
//                 </p>
//               </div>
//             </div>

//             {/* CALCULATE BUTTON */}
//             <button
//               type="button"
//               onClick={handleCalculate}
//               className="
//                 mt-3 flex h-10 w-full items-center
//                 justify-center gap-2 rounded-xl
//                 bg-protein-green text-sm font-bold text-white
//                 shadow-sm transition-all duration-200
//                 hover:bg-green-800 hover:shadow-md
//                 active:scale-[0.99]
//               "
//             >
//               Calculate
//               <ArrowRight size={16} />
//             </button>

//             <p className="mt-1.5 text-center text-[12px] leading-3 text-slate-400">
//               Results are estimates. Consult a professional for medical advice.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  Heart,
  Info,
  Leaf,
  ShieldAlert,
  UserRound,
} from "lucide-react";

import { LuUserRound, LuBaby } from "react-icons/lu";
import { GiWeightLiftingUp } from "react-icons/gi";
import { FaPersonPregnant, FaPersonBreastfeeding } from "react-icons/fa6";
import { FaChild, FaFemale } from "react-icons/fa";

import SectionTag from "./SectionTag";
import {
  BODYBUILDER_PROTEIN_FACTOR,
  ADULT_PROTEIN_FACTOR,
  LACTATION_STAGES,
  TRIMESTERS,
  calculateProtein,
} from "../utils/proteinCalculator";

const PROFILES = [
  "Adult",
  "Kid",
  "Pregnant Woman",
  "Feeding Mother",
  "Bodybuilder",
];

const PROFILE_ICONS = {
  Adult: LuUserRound,
  Kid: LuBaby,
  "Pregnant Woman": FaPersonPregnant,
  "Feeding Mother": FaPersonBreastfeeding,
  Bodybuilder: GiWeightLiftingUp,
};

// Short line under the profile tabs telling the user which rule is used.
const PROFILE_HINTS = {
  Adult: `Healthy-weight based · ${ADULT_PROTEIN_FACTOR} g per kg (1.0 g at 60+)`,
  Kid: "Fixed ICMR-NIN 2020 values by age and gender",
  "Pregnant Woman": `Weight × ${ADULT_PROTEIN_FACTOR} g per kg + extra for the trimester`,
  "Feeding Mother": `Weight × ${ADULT_PROTEIN_FACTOR} g per kg + extra for months after delivery`,
  Bodybuilder: `Training target · ${BODYBUILDER_PROTEIN_FACTOR} g per kg body weight`,
};

const GENDER_OPTIONS = [
  { id: "Boy", label: "Boy", Icon: FaChild },
  { id: "Girl", label: "Girl", Icon: FaFemale },
];

// Age ranges per profile (PDF: children 1-18, adults 19+, body builders 18+).
const AGE_RANGES = {
  Adult: { min: 19, max: 100, defaultAge: 25 },
  Kid: { min: 1, max: 18, defaultAge: 10 },
  "Pregnant Woman": { min: 18, max: 50, defaultAge: 26 },
  "Feeding Mother": { min: 18, max: 50, defaultAge: 26 },
  Bodybuilder: { min: 18, max: 100, defaultAge: 25 },
};

const getAgeRange = (selectedProfile) =>
  AGE_RANGES[selectedProfile] ?? AGE_RANGES.Adult;

const BENEFITS = [
  { Icon: UserRound, title: "Understand", subtitle: "Your Body" },
  { Icon: Leaf, title: "Know Protein", subtitle: "Requirement" },
  { Icon: BarChart3, title: "Get Your BMI", subtitle: "" },
  { Icon: Heart, title: "Make Better", subtitle: "Food Choices" },
];

const formatExtra = (grams) => (grams > 0 ? `+${grams} g` : "No extra");

// A row of selectable cards (gender, trimester, feeding stage).
function OptionGroup({ title, helper, options, value, onChange, columns = 3 }) {
  return (
    <div className="mt-1 rounded-2xl border border-theme-border/60 bg-white p-3 shadow-sm">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xs font-semibold text-theme-ink-muted">{title}</p>
        {helper && (
          <p className="text-[10px] font-medium text-theme-ink-muted/80">
            {helper}
          </p>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label={title}
        className={`mt-2 grid gap-2 ${columns === 2 ? "grid-cols-2" : "grid-cols-3"}`}
      >
        {options.map((option) => {
          const selected = value === option.id;
          const Icon = option.Icon;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.id)}
              className={`relative flex min-w-0 flex-col items-center justify-center rounded-xl border px-1.5 py-2.5 text-center transition-all duration-200 ${
                selected
                  ? "border-theme-primary bg-theme-surface-alt text-theme-primary shadow-sm"
                  : "border-theme-border bg-white text-theme-ink-muted hover:border-theme-border-strong hover:bg-theme-surface/60"
              }`}
            >
              {selected && (
                <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-theme-primary text-white">
                  <Check size={10} strokeWidth={3} />
                </span>
              )}

              {Icon ? (
                <span className="flex items-center gap-2">
                  <Icon size={18} />
                  <span className="text-sm font-semibold">{option.label}</span>
                </span>
              ) : (
                <span className="text-[12px] font-bold leading-tight sm:text-sm">
                  {option.label}
                </span>
              )}

              {option.hint && (
                <span className="mt-0.5 text-[10px] font-medium leading-tight text-theme-ink-muted">
                  {option.hint}
                </span>
              )}

              {option.badge && (
                <span
                  className={`mt-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    selected
                      ? "bg-theme-primary text-white"
                      : "bg-theme-sparkle-soft text-theme-primary"
                  }`}
                >
                  {option.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function BMISection({ showToast }) {
  const [profile, setProfile] = useState("Adult");
  const [age, setAge] = useState(AGE_RANGES.Adult.defaultAge);
  const [heightUnit, setHeightUnit] = useState("cm");
  const [height, setHeight] = useState(170);
  const [weightUnit, setWeightUnit] = useState("kg");
  const [weight, setWeight] = useState(70);
  const [gender, setGender] = useState(null);
  const [trimester, setTrimester] = useState(null);
  const [lactation, setLactation] = useState(null);
  const [safetyFlag, setSafetyFlag] = useState(false);
  const [result, setResult] = useState(null);

  const notify = (message) => {
    if (typeof showToast === "function") {
      showToast(message);
    } else {
      window.alert(message);
    }
  };

  const invalidateResult = () => {
    setResult(null);
  };

  const handleProfileChange = (nextProfile) => {
    if (nextProfile === profile) return;
    setProfile(nextProfile);
    setAge(getAgeRange(nextProfile).defaultAge);
    invalidateResult();
  };

  const getHeightCm = () => {
    const value = Number(height);
    return heightUnit === "cm" ? value : value * 30.48;
  };

  const getWeightKg = () => {
    const value = Number(weight);
    return weightUnit === "kg" ? value : value * 0.45359237;
  };

  const validateForm = () => {
    const ageValue = Number(age);
    const heightValue = Number(height);
    const weightValue = Number(weight);

    const { min: ageMin, max: ageMax } = getAgeRange(profile);

    if (
      age === "" ||
      !Number.isFinite(ageValue) ||
      ageValue < ageMin ||
      ageValue > ageMax
    ) {
      notify(
        `For the ${profile} profile, age must be between ${ageMin} and ${ageMax} years.`,
      );
      return false;
    }

    if (!Number.isFinite(heightValue) || heightValue <= 0) {
      notify("Please enter a valid height.");
      return false;
    }

    if (heightUnit === "cm" && (heightValue < 50 || heightValue > 249)) {
      notify("Height must be between 50 and 249 cm.");
      return false;
    }

    if (heightUnit === "ft" && (heightValue < 2 || heightValue > 11.9)) {
      notify("Height must be between 2 and 11.9 ft.");
      return false;
    }

    if (!Number.isFinite(weightValue) || weightValue <= 0) {
      notify("Please enter a valid weight.");
      return false;
    }

    if (weightUnit === "kg" && (weightValue < 5 || weightValue > 209)) {
      notify("Weight must be between 5 and 209 kg.");
      return false;
    }

    if (weightUnit === "lb" && (weightValue < 11 || weightValue > 419)) {
      notify("Weight must be between 11 and 419 lb.");
      return false;
    }

    if (profile === "Feeding Mother" && !lactation) {
      notify("Please select how many months it has been since delivery.");
      return false;
    }

    return true;
  };

  const handleCalculate = () => {
    if (!validateForm()) return;

    const heightCm = getHeightCm();
    const weightKg = getWeightKg();

    setResult(
      calculateProtein({
        profile,
        age: Number(age),
        weightKg,
        heightCm,
        gender: profile === "Kid" ? gender : null,
        trimester: profile === "Pregnant Woman" ? trimester : null,
        lactation: profile === "Feeding Mother" ? lactation : null,
        safetyFlag: profile === "Bodybuilder" && safetyFlag,
      }),
    );
  };

  const handleHeightUnitChange = (nextUnit) => {
    if (nextUnit === heightUnit) return;

    const currentHeight = Number(height);

    if (Number.isFinite(currentHeight) && currentHeight > 0) {
      if (nextUnit === "ft") {
        setHeight(Number((currentHeight / 30.48).toFixed(1)));
      } else {
        setHeight(Math.round(currentHeight * 30.48));
      }
    }

    setHeightUnit(nextUnit);
    invalidateResult();
  };

  const handleWeightUnitChange = (nextUnit) => {
    if (nextUnit === weightUnit) return;

    const currentWeight = Number(weight);

    if (Number.isFinite(currentWeight) && currentWeight > 0) {
      if (nextUnit === "lb") {
        setWeight(Math.round(currentWeight / 0.45359237));
      } else {
        setWeight(Math.round(currentWeight * 0.45359237));
      }
    }

    setWeightUnit(nextUnit);
    invalidateResult();
  };

  const unitButtonClass = (selected) =>
    `flex-1 rounded-lg py-1.5 text-xs font-semibold transition ${
      selected
        ? "bg-white text-theme-primary shadow-sm"
        : "text-theme-ink-muted hover:text-theme-primary"
    }`;

  const { min: ageMin, max: ageMax } = getAgeRange(profile);
  const ageNumber = Number(age);

  const stepAge = (delta) => {
    const base = Number.isFinite(ageNumber) && age !== "" ? ageNumber : ageMin;
    setAge(Math.min(ageMax, Math.max(ageMin, base + delta)));
    invalidateResult();
  };

  const calculated = Boolean(result);
  const hasProtein = calculated && result.protein !== null;

  return (
    <section
      id="protein-calculator"
      className="scroll-mt-0 bg-white px-3 py-8 sm:px-5 sm:py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl rounded-3xl border border-theme-border/80 bg-theme-surface p-4 shadow-lg shadow-theme-primary/5 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[45%_50%] lg:gap-7">
          {/* LEFT CONTENT */}
          <div className="min-w-0">
            <SectionTag>Personalized Nutrition Insights</SectionTag>

            <h2 className="mt-4 text-[28px] font-bold leading-[1.12] tracking-tight text-theme-primary sm:text-[34px]">
              Know Your Protein Need
              <br />
              &amp; BMI in Seconds
            </h2>

            <p className="mt-3 max-w-[430px] text-base font-medium leading-6 text-theme-ink/85">
              Get personalized results based on your age, life stage and goals.
              One simple calculator for everyone, built on ICMR-NIN 2020
              guidelines.
            </p>

            <div className="mt-5 grid grid-cols-4 gap-1 sm:mt-6 sm:gap-2">
              {BENEFITS.map(({ Icon, title, subtitle }) => (
                <div key={title} className="min-w-0 text-center">
                  <div className="mx-auto grid h-9 w-9 place-items-center rounded-full border border-theme-border bg-white text-theme-primary shadow-sm sm:h-11 sm:w-11">
                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="sm:h-[21px] sm:w-[21px]"
                    />
                  </div>

                  <p className="mt-2 text-[10px] font-semibold leading-3 text-theme-ink sm:text-xs">
                    {title}
                  </p>

                  {subtitle && (
                    <p className="text-[9px] font-medium leading-3 text-theme-ink-muted sm:text-xs">
                      {subtitle}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CALCULATOR CARD */}
          <div className="mx-auto w-full max-w-[500px] min-w-0 rounded-2xl border border-theme-border/70 bg-white p-3 shadow-lg sm:p-4">
            {/* PROFILE TABS */}
            <div className="flex items-start justify-center gap-1.5 pb-2 sm:gap-3">
              {PROFILES.map((item) => {
                const Icon = PROFILE_ICONS[item];
                const selected = profile === item;

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleProfileChange(item)}
                    aria-label={item}
                    aria-pressed={selected}
                    className="group flex min-w-0 flex-1 flex-col items-center gap-1.5"
                  >
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl border transition-all duration-200 sm:h-12 sm:w-12 ${
                        selected
                          ? "border-theme-primary bg-theme-primary text-white shadow-md"
                          : "border-theme-border bg-white text-theme-primary hover:border-theme-primary hover:bg-theme-surface"
                      }`}
                    >
                      <Icon size={25} strokeWidth={1.8} />
                    </span>

                    <span
                      className={`max-w-full text-center text-[9px] font-semibold leading-tight sm:text-[11px] ${
                        selected ? "text-theme-primary" : "text-theme-ink-muted"
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* WHICH RULE IS USED */}
            <p className="mb-2 flex items-center justify-center gap-1.5 rounded-xl bg-theme-surface/70 px-3 py-1.5 text-center text-[11px] font-semibold text-theme-primary">
              <Calculator size={13} className="shrink-0" />
              {PROFILE_HINTS[profile]}
            </p>

            {/* KID GENDER */}
            {profile === "Kid" && (
              <OptionGroup
                title="Select Gender"
                helper="Values differ from age 10"
                options={GENDER_OPTIONS}
                value={gender}
                columns={2}
                onChange={(next) => {
                  setGender(next);
                  invalidateResult();
                }}
              />
            )}

            {/* PREGNANCY TRIMESTER */}
            {profile === "Pregnant Woman" && (
              <OptionGroup
                title="Select Trimester"
                helper="Extra protein per day"
                options={TRIMESTERS.map((t) => ({
                  id: t.id,
                  label: t.label,
                  hint: t.hint,
                  badge: formatExtra(t.extra),
                }))}
                value={trimester}
                onChange={(next) => {
                  setTrimester(next);
                  invalidateResult();
                }}
              />
            )}

            {/* BREASTFEEDING STAGE */}
            {profile === "Feeding Mother" && (
              <OptionGroup
                title="Months After Delivery"
                helper="Extra protein per day"
                options={LACTATION_STAGES.map((s) => ({
                  id: s.id,
                  label: s.label,
                  hint: s.hint,
                  badge: formatExtra(s.extra),
                }))}
                value={lactation}
                onChange={(next) => {
                  setLactation(next);
                  invalidateResult();
                }}
              />
            )}

            {/* BODYBUILDER SAFETY CHECK */}
            {profile === "Bodybuilder" && (
              <label
                className={`mt-1 flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 shadow-sm transition ${
                  safetyFlag
                    ? "border-amber-300 bg-amber-50"
                    : "border-theme-border/60 bg-white hover:border-theme-border-strong"
                }`}
              >
                <input
                  type="checkbox"
                  checked={safetyFlag}
                  onChange={(event) => {
                    setSafetyFlag(event.target.checked);
                    invalidateResult();
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-theme-primary"
                />
                <span className="text-xs leading-5 text-theme-ink">
                  <span className="flex items-center gap-1 font-bold">
                    <ShieldAlert size={13} className="text-amber-600" />
                    I have a kidney or liver condition
                  </span>
                  <span className="text-theme-ink-muted">
                    or a doctor has advised me to limit protein. The normal
                    adult amount will be used instead.
                  </span>
                </span>
              </label>
            )}

            {/* AGE */}
            <div className="mt-2 rounded-2xl border border-theme-border/60 bg-white p-3 shadow-sm">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="calculator-age"
                  className="block text-xs font-semibold text-theme-ink-muted"
                >
                  Age (YRS)
                </label>
                <span className="text-[10px] font-medium text-theme-ink-muted/80">
                  {ageMin}–{ageMax} years
                </span>
              </div>

              <div className="mt-1.5 flex h-10 items-center overflow-hidden rounded-xl bg-theme-surface/70">
                <button
                  type="button"
                  onClick={() => stepAge(-1)}
                  disabled={age !== "" && ageNumber <= ageMin}
                  className="flex h-full w-11 shrink-0 items-center justify-center text-lg font-semibold text-theme-ink transition hover:bg-theme-surface-alt disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Decrease age"
                >
                  −
                </button>

                <div className="flex flex-1 items-center justify-center gap-1">
                  <input
                    id="calculator-age"
                    type="number"
                    inputMode="numeric"
                    min={ageMin}
                    max={ageMax}
                    value={age}
                    onChange={(event) => {
                      const value = event.target.value;
                      setAge(value === "" ? "" : Math.trunc(Number(value)));
                      invalidateResult();
                    }}
                    onBlur={() => {
                      if (age === "" || !Number.isFinite(ageNumber)) {
                        setAge(ageMin);
                      } else {
                        setAge(Math.min(ageMax, Math.max(ageMin, ageNumber)));
                      }
                    }}
                    className="w-16 appearance-none border-0 bg-transparent p-0 text-center text-sm font-semibold text-theme-ink outline-none focus:ring-0"
                    aria-label="Enter age in years"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => stepAge(1)}
                  disabled={age !== "" && ageNumber >= ageMax}
                  className="flex h-full w-11 shrink-0 items-center justify-center text-lg font-semibold text-theme-ink transition hover:bg-theme-surface-alt disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Increase age"
                >
                  +
                </button>
              </div>
            </div>

            {/* HEIGHT, WEIGHT, BMI AND PROTEIN */}
            <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
              {/* HEIGHT */}
              <div className="min-w-0 rounded-2xl border border-theme-border/60 bg-white p-2.5 shadow-sm">
                <label className="text-xs font-semibold text-theme-ink-muted">
                  Height
                </label>

                <input
                  type="number"
                  inputMode="decimal"
                  min={heightUnit === "cm" ? 50 : 2}
                  max={heightUnit === "cm" ? 249 : 11.9}
                  step={heightUnit === "cm" ? 1 : 0.1}
                  value={height}
                  onChange={(event) => {
                    setHeight(event.target.value);
                    invalidateResult();
                  }}
                  aria-label={`Height in ${heightUnit}`}
                  className="mt-2 h-10 w-full min-w-0 rounded-xl bg-theme-surface/70 px-2 text-sm font-medium text-theme-ink outline-none focus:ring-2 focus:ring-theme-primary"
                />

                <div className="mt-2 flex items-center rounded-xl bg-theme-surface/70 p-0.5">
                  <button
                    type="button"
                    onClick={() => handleHeightUnitChange("cm")}
                    className={unitButtonClass(heightUnit === "cm")}
                  >
                    CM
                  </button>

                  <button
                    type="button"
                    onClick={() => handleHeightUnitChange("ft")}
                    className={unitButtonClass(heightUnit === "ft")}
                  >
                    FT
                  </button>
                </div>
              </div>

              {/* WEIGHT */}
              <div className="min-w-0 rounded-2xl border border-theme-border/60 bg-white p-2.5 shadow-sm">
                <label className="text-xs font-semibold text-theme-ink-muted">
                  Weight
                </label>

                <input
                  type="number"
                  inputMode="decimal"
                  min={weightUnit === "kg" ? 5 : 11}
                  max={weightUnit === "kg" ? 209 : 419}
                  step="0.1"
                  value={weight}
                  onChange={(event) => {
                    setWeight(event.target.value);
                    invalidateResult();
                  }}
                  aria-label={`Weight in ${weightUnit}`}
                  className="mt-2 h-10 w-full min-w-0 rounded-xl bg-theme-surface/70 px-2 text-sm font-medium text-theme-ink outline-none focus:ring-2 focus:ring-theme-primary"
                />

                <div className="mt-2 flex items-center rounded-xl bg-theme-surface/70 p-0.5">
                  <button
                    type="button"
                    onClick={() => handleWeightUnitChange("kg")}
                    className={unitButtonClass(weightUnit === "kg")}
                  >
                    KG
                  </button>

                  <button
                    type="button"
                    onClick={() => handleWeightUnitChange("lb")}
                    className={unitButtonClass(weightUnit === "lb")}
                  >
                    LB
                  </button>
                </div>
              </div>

              {/* BMI RESULT */}
              <div className="flex min-h-[130px] min-w-0 flex-col items-center justify-center rounded-2xl border border-theme-border/60 bg-white p-2 text-center shadow-sm">
                <BarChart3 size={20} className="text-theme-primary" />

                <p className="mt-2 text-xs font-semibold text-theme-ink-muted">
                  Your BMI
                </p>

                <p className="mt-2 text-2xl font-extrabold text-theme-primary">
                  {calculated ? result.bmi.toFixed(1) : "--"}
                </p>

                <span
                  className={`mt-1 rounded-full px-2 py-1 text-[9px] font-bold uppercase leading-3 tracking-wide ${
                    calculated
                      ? "bg-theme-sparkle-soft text-theme-primary"
                      : "bg-theme-surface text-theme-ink-muted"
                  }`}
                >
                  {calculated ? result.bmiClass : "--"}
                </span>
              </div>

              {/* DAILY PROTEIN RESULT */}
              <div className="flex min-h-[130px] min-w-0 flex-col items-center justify-center rounded-2xl border border-theme-border/60 bg-white p-2 text-center shadow-sm">
                <Heart size={20} className="text-theme-accent" />

                <p className="mt-2 text-xs font-semibold text-theme-ink-muted">
                  Daily Protein
                </p>

                <p className="mt-2 text-2xl font-extrabold text-theme-accent">
                  {hasProtein ? `${result.protein}g` : "--"}
                </p>

                <p className="mt-1 text-[9px] font-semibold leading-3 text-theme-ink-muted">
                  {calculated ? result.label : "Recommended daily need"}
                </p>
              </div>
            </div>

            {/* HOW IT WAS CALCULATED */}
            {calculated && (
              <div className="mt-2 space-y-2" aria-live="polite">
                <div className="flex items-start gap-2 rounded-xl border border-theme-border/60 bg-theme-surface/60 px-3 py-2 text-[11px] leading-4 text-theme-ink">
                  <Info size={14} className="mt-0.5 shrink-0 text-theme-primary" />
                  <p>
                    <span className="font-bold text-theme-primary">
                      How we calculated:{" "}
                    </span>
                    {result.breakdown}
                    {hasProtein && (
                      <>
                        {" "}= <span className="font-bold">{result.protein} g/day</span>
                      </>
                    )}
                    {result.bmiNote && (
                      <span className="block text-theme-ink-muted">
                        {result.bmiNote}
                      </span>
                    )}
                  </p>
                </div>

                {result.reviewReasons.length > 0 && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] leading-4 text-amber-900">
                    <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-600" />
                    <div>
                      <p className="font-bold">Please check with a dietitian</p>
                      <ul className="mt-0.5 list-disc pl-4">
                        {result.reviewReasons.map((reason) => (
                          <li key={reason}>{reason}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CALCULATE BUTTON */}
            <button
              type="button"
              onClick={handleCalculate}
              className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-theme-accent px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-theme-accent-hover hover:shadow-md active:scale-[0.99]"
            >
              Calculate
              <ArrowRight size={17} />
            </button>

            <p className="mt-2 text-center text-[10px] leading-4 text-theme-ink-muted">
              Results are estimates based on ICMR-NIN RDA 2020. Consult a
              qualified healthcare professional for personalized medical or
              nutrition advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
