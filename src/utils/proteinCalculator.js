// EatProtein BMI and daily protein rules.
// Source: "EatProtein - BMI and Daily Protein: How It Is Calculated"
// (ICMR-NIN RDA 2020, WHO growth references). A dietitian must approve these
// rules before production.

export const ADULT_PROTEIN_FACTOR = 0.83; // g per kg
export const SENIOR_PROTEIN_FACTOR = 1.0; // age 60+ (ICMR range 1.0-1.2, lower end)
export const BODYBUILDER_PROTEIN_FACTOR = 1.5; // training target, not an RDA
export const SENIOR_AGE = 60;

// Pregnant and breastfeeding women: the weight entered x 0.83 g/kg (no BMI
// adjustment) plus the extra for the trimester or months after delivery.

export const TRIMESTERS = [
  { id: 1, label: "1st Trimester", hint: "0-3 Months", extra: 0.6 },
  { id: 2, label: "2nd Trimester", hint: "4-6 Months", extra: 9.5 },
  { id: 3, label: "3rd Trimester", hint: "7-9 Months", extra: 22.0 },
];

export const LACTATION_STAGES = [
  { id: "0-6", label: "0–6 Months", hint: "After delivery", extra: 17 },
  { id: "7-12", label: "7–12 Months", hint: "After delivery", extra: 13 },
  { id: "12+", label: "Over 12 Months", hint: "After delivery", extra: 0 },
];

// ICMR-NIN 2020 fixed values for children (g/day). Weight does not change them.
export const CHILD_PROTEIN_TABLE = [
  { minAge: 1, maxAge: 3, Boy: 12.5, Girl: 12.5 },
  { minAge: 4, maxAge: 6, Boy: 16, Girl: 16 },
  { minAge: 7, maxAge: 9, Boy: 23, Girl: 23 },
  { minAge: 10, maxAge: 12, Boy: 32, Girl: 33 },
  { minAge: 13, maxAge: 15, Boy: 45, Girl: 43 },
  { minAge: 16, maxAge: 18, Boy: 55, Girl: 46 },
];

const round2 = (value) => Math.round(value * 100) / 100;
const round1 = (value) => Math.round(value * 10) / 10;

// Whole grams for the screen; 0.5 and above rounds up.
export const toWholeGrams = (grams) => Math.round(grams + 1e-9);

export function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return round2(weightKg / (heightM * heightM));
}

// Asian Indian cut-offs, adults 19+.
export function adultBmiClass(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 23) return "Normal range";
  if (bmi < 25) return "Overweight / increased risk";
  return "Obesity range";
}

// Adult rule: weight adjusted to a healthy BMI, then x 0.83 (x 1.0 at 60+).
function adultProtein(weightKg, bmi, age) {
  let weightUsed = weightKg;
  let weightNote = "Actual weight";

  if (bmi > 25) {
    weightUsed = (weightKg * 23) / bmi;
    weightNote = "Weight at BMI 23";
  } else if (bmi < 18.5) {
    weightUsed = (weightKg * 18.5) / bmi;
    weightNote = "Weight at BMI 18.5";
  }

  const factor = age >= SENIOR_AGE ? SENIOR_PROTEIN_FACTOR : ADULT_PROTEIN_FACTOR;
  // Exact grams are computed from the weight shown (1 decimal), as in the
  // worked example: 66.5 kg x 0.83 = 55 g.
  const shownWeight = round1(weightUsed);
  const grams = shownWeight * factor;

  return {
    grams,
    breakdown: `${weightNote} ${shownWeight} kg × ${factor.toFixed(2)} g/kg${
      age >= SENIOR_AGE ? " (age 60+)" : ""
    }`,
  };
}

/**
 * @param {object} input
 * @param {"Adult"|"Kid"|"Pregnant Woman"|"Feeding Mother"|"Bodybuilder"} input.profile
 * @param {number} input.age          years
 * @param {number} input.weightKg
 * @param {number} input.heightCm
 * @param {"Boy"|"Girl"|null} [input.gender]      kids only
 * @param {1|2|3|null} [input.trimester]           pregnant only
 * @param {"0-6"|"7-12"|"12+"|null} [input.lactation] feeding mother only
 * @param {boolean} [input.safetyFlag]             bodybuilder: kidney/liver disease or advised protein limit
 */
export function calculateProtein(input) {
  const { profile, age, weightKg, heightCm } = input;
  const bmi = calculateBmi(weightKg, heightCm);
  const reviewReasons = [];

  if (bmi < 14 || bmi > 50) {
    reviewReasons.push("BMI is outside the usual range (below 14 or above 50).");
  }

  let bmiClass = "";
  let bmiNote = "";
  let grams = 0;
  let breakdown = "";
  let label = "Recommended daily need";

  switch (profile) {
    case "Kid": {
      // WHO BMI-for-age applies under 19; adult classes are not used.
      bmiClass = adultBmiClass(bmi);
      bmiNote =
        "For children, a doctor reads BMI on the WHO BMI-for-age chart; this status is a guide only.";

      const row = CHILD_PROTEIN_TABLE.find(
        (r) => age >= r.minAge && age <= r.maxAge
      );
      if (!row) {
        return {
          bmi,
          bmiClass,
          bmiNote,
          protein: null,
          label,
          breakdown: "No protein number is given under 1 year (infant-feeding guidance).",
          reviewReasons,
        };
      }

      if (input.gender === "Boy" || input.gender === "Girl") {
        grams = row[input.gender];
        breakdown = `ICMR-NIN value for ${input.gender === "Boy" ? "boys" : "girls"} aged ${row.minAge}–${row.maxAge}`;
      } else {
        grams = Math.min(row.Boy, row.Girl);
        breakdown = `ICMR-NIN value for age ${row.minAge}–${row.maxAge} (lower value, gender not selected)`;
        reviewReasons.push("Gender not selected, so the lower value is used.");
      }
      break;
    }

    case "Pregnant Woman": {
      bmiClass = adultBmiClass(bmi);
      bmiNote = "BMI is a guide only during pregnancy, as weight gain is expected.";

      let trimester = TRIMESTERS.find((t) => t.id === input.trimester);
      if (!trimester) {
        trimester = TRIMESTERS[0];
        reviewReasons.push("Trimester not selected, so the 1st trimester is used.");
      }
      if (age < 19) {
        reviewReasons.push("Adolescent pregnancy needs a specialist's advice.");
      }

      const shownWeight = round1(weightKg);
      const base = round1(shownWeight * ADULT_PROTEIN_FACTOR);
      grams = shownWeight * ADULT_PROTEIN_FACTOR + trimester.extra;
      breakdown = `${shownWeight} kg × ${ADULT_PROTEIN_FACTOR} g/kg (${base} g) + ${trimester.extra} g (${trimester.label})`;
      break;
    }

    case "Feeding Mother": {
      bmiClass = adultBmiClass(bmi);
      bmiNote = "BMI is a guide only while breastfeeding.";

      const stage =
        LACTATION_STAGES.find((s) => s.id === input.lactation) ??
        LACTATION_STAGES[0];

      const shownWeight = round1(weightKg);
      const base = round1(shownWeight * ADULT_PROTEIN_FACTOR);
      grams = shownWeight * ADULT_PROTEIN_FACTOR + stage.extra;
      breakdown = `${shownWeight} kg × ${ADULT_PROTEIN_FACTOR} g/kg (${base} g) + ${stage.extra} g (${stage.label.toLowerCase()} after delivery)`;
      break;
    }

    case "Bodybuilder": {
      bmiClass = adultBmiClass(bmi);
      bmiNote = "BMI can read high for muscular builds, as it does not separate muscle from fat.";

      if (input.safetyFlag) {
        const adult = adultProtein(weightKg, bmi, age);
        grams = adult.grams;
        breakdown = `${adult.breakdown} (normal adult rule because of the health condition)`;
        reviewReasons.push(
          "Kidney/liver condition or advised protein limit: please confirm with your doctor."
        );
      } else {
        const shownWeight = round1(weightKg);
        grams = shownWeight * BODYBUILDER_PROTEIN_FACTOR;
        breakdown = `${shownWeight} kg × ${BODYBUILDER_PROTEIN_FACTOR} g/kg (sports target, not an RDA)`;
        label = "Training target";
      }
      break;
    }

    case "Adult":
    default: {
      bmiClass = adultBmiClass(bmi);
      const adult = adultProtein(weightKg, bmi, age);
      grams = adult.grams;
      breakdown = adult.breakdown;
      break;
    }
  }

  return {
    bmi,
    bmiClass,
    bmiNote,
    exactGrams: grams,
    protein: toWholeGrams(grams),
    label,
    breakdown,
    reviewReasons,
  };
}
