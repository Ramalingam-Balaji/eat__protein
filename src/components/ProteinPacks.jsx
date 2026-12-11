
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  UsersRound,
} from "lucide-react";

import SectionTag from "./SectionTag";
import {
  PACK_CATEGORIES,
  PACK_TYPES,
  PROTEIN_PACKS,
} from "../data/proteinPacksData";

export default function ProteinPacks() {
  const [activeCategory, setActiveCategory] = useState("all");

  const packs = PROTEIN_PACKS[activeCategory] ?? PROTEIN_PACKS.all;

  const handleViewPack = (pack) => {
    // Scroll to the app download section by default.
    if (pack.buttonLink === "#app-promo") {
      document.getElementById("app-promo")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    window.location.href = pack.buttonLink;
  };

  return (
    <section
      id="protein-packs"
      className="overflow-hidden bg-theme-surface py-14 sm:py-16 lg:py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading and category filter */}
        <div className="mb-7 flex flex-col gap-5 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionTag>PROTEIN PACKS</SectionTag>

            <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-theme-ink sm:text-[36px]">
              Daily. Weekly. <span className="text-theme-primary">Monthly Packs</span>
            </h2>

            <p className="mt-2 max-w-xl text-base font-medium leading-7 text-theme-ink-muted">
              Convenient protein packs for your lifestyle, goals and family.
              Browse all packs and choose your favorites on the EatProtein app.
            </p>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap items-center gap-2">
            {PACK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-theme-primary bg-theme-primary text-white shadow-sm"
                      : "border-theme-border bg-white text-theme-ink hover:border-theme-primary hover:bg-theme-surface-alt hover:text-theme-primary"
                  }`}
                >
                 {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pack cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {packs.map((pack, index) => {
            const type = PACK_TYPES[index];
            const Icon = type.icon;

            return (
              <article
                key={`${activeCategory}-${type.id}`}
                className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6 ${
                  index === 1
                    ? "border-theme-border-strong"
                    : "border-theme-border/70"
                }`}
              >
                {/* Card content */}
                <div className="flex flex-1 items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <div
                      className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${type.iconBg}`}
                    >
                      <Icon size={20} className={type.iconColor} />
                    </div>

                    <h3 className="text-lg font-bold leading-snug text-theme-ink sm:text-xl">
                      {pack.title}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium leading-5 text-theme-ink-muted sm:text-sm">
                      {pack.description}
                    </p>

                    {/* Features */}
                    <ul className="mt-3 space-y-2">
                      {pack.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs font-medium leading-4 text-theme-ink sm:text-sm"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 fill-theme-sparkle text-white"
                            strokeWidth={2.5}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Food image */}
                  <div className="mt-2 w-[38%] shrink-0 sm:w-[40%]">
                    <img
                      src={pack.image}
                      alt={pack.title}
                      loading="lazy"
                      className="aspect-[4/5] w-full rounded-xl object-cover sm:aspect-square"
                    />
                  </div>
                </div>

                {/* Card action */}
                <div className="mt-4 flex justify-end border-t border-theme-border/40 pt-3">
                  <button
                    type="button"
                    onClick={() => handleViewPack(pack)}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border-2 border-theme-primary bg-white px-5 py-2 text-xs font-semibold text-theme-primary transition duration-200 hover:bg-theme-primary hover:text-white sm:text-sm"
                  >
                    {pack.buttonLabel}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Supporting note */}
        <p className="mt-5 text-center text-xs font-medium leading-5 text-theme-ink-muted">
          Explore food options that fit your preferences and daily routine.
        </p>
      </div>
    </section>
  );
}
