
import {
  ShieldCheck,
  Heart,
  UsersRound,
  MapPin,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Verified Nutrition Information",
    text: "Make informed choices\nwith nutrition intelligence.",
    iconColor: "text-theme-primary",
    iconBg: "bg-theme-surface-alt",
  },
  {
    icon: Heart,
    title: "Wide Food Choices",
    text: "From everyday foods to\nspecial diets.",
    iconColor: "text-theme-accent",
    iconBg: "bg-theme-accent-soft",
  },
  {
    icon: UsersRound,
    title: "Supports Your Goals",
    text: "Weight management,\nfitness, immunity and more.",
    iconColor: "text-theme-sparkle",
    iconBg: "bg-theme-sparkle-soft",
  },
  {
    icon: MapPin,
    title: "Local Store Network",
    text: "Access foods from\nyour nearby stores.",
    iconColor: "text-theme-primary",
    iconBg: "bg-theme-surface",
  },
];

export default function WhyChooseEatProtein() {
  return (
    <section
      id="why-choose-eatprotein"
      className="bg-white px-4 sm:px-6 pt-0 pb-5 lg:px-8"
    >
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-[28px] font-bold leading-tight tracking-tight text-theme-ink sm:text-[34px]">
          Why Choose{" "}
          <span className="text-theme-primary">EatProtein</span>
        </h2>

        {/* Feature cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(
            ({ icon: Icon, title, text, iconColor, iconBg }) => (
              <article
                key={title}
                className="flex min-w-0 items-center gap-3.5 rounded-2xl border border-theme-border/60 bg-white px-4 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-theme-border-strong hover:shadow-md sm:px-5 sm:py-4"
              >
                {/* Feature icon */}
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${iconBg} sm:h-11 sm:w-11`}
                >
                  <Icon
                    size={21}
                    strokeWidth={2}
                    className={iconColor}
                  />
                </div>

                {/* Feature details */}
                <div className="min-w-0">
                  <h3 className="text-sm font-bold leading-snug text-theme-ink sm:text-base">
                    {title}
                  </h3>

                  <p className="mt-1 whitespace-pre-line text-xs font-medium leading-[1.5] text-theme-ink-muted sm:text-sm">
                    {text}
                  </p>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
