import { Apple, BarChart3, Bell, Play, Target, Users } from "lucide-react";
import SectionTag from "./SectionTag";

// Images live in public/assets.
const APP_SCREEN = "/assets/family-protein-planner-app.webp";
const APP_ICON = "/assets/eatprotein-new-icon.png";
// Photo: Pexels, photo 9345665 by Anna Pou (free under the Pexels license).
const FAMILY_PHOTO = "/assets/family-protein-meal.webp";

const APP_STORE_URL = "https://apps.apple.com/in/app/eat-protein/id6636532383";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.mannschaft.eatprotien";

const FEATURES = [
  { Icon: Users, title: "Multiple", subtitle: "Family Profiles" },
  { Icon: Target, title: "Goal-Based", subtitle: "Protein Targets" },
  { Icon: BarChart3, title: "Daily", subtitle: "Tracking" },
  { Icon: Bell, title: "Smart", subtitle: "Recommendations" },
];

const STORE_BUTTONS = [
  { href: APP_STORE_URL, Icon: Apple, small: "Download on the", label: "App Store" },
  { href: PLAY_STORE_URL, Icon: Play, small: "GET IT ON", label: "Google Play" },
];

export default function FamilyProteinPlanner() {
  return (
    <section className="bg-white px-3 pb-6 sm:px-5 sm:pb-8 lg:pb-10">
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-theme-border/80 bg-gradient-to-br from-theme-surface via-white to-theme-sparkle-soft p-5 shadow-lg shadow-theme-primary/5 sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-stretch lg:gap-8">
          {/* LEFT CONTENT */}
          <div className="min-w-0">
            <SectionTag lime>Family Protein Planner</SectionTag>

            <h2 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-tight text-theme-primary-dark sm:text-[38px]">
              Manage Your
              <br />
              Family&apos;s Protein Goals
              <br />
              <span className="text-theme-accent">in One Place</span>
            </h2>

            <p className="mt-3 max-w-[460px] text-base font-medium leading-6 text-theme-ink/85">
              Create health profiles for each family member, set goals (weight,
              fitness, during pregnancy, etc.) and track daily protein for the
              whole family.
            </p>

            <div className="mt-6 grid max-w-[480px] grid-cols-4 gap-2">
              {FEATURES.map(({ Icon, title, subtitle }) => (
                <div key={title} className="min-w-0 text-center">
                  <div className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-theme-border bg-white text-theme-primary shadow-sm sm:h-12 sm:w-12">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <p className="mt-2 text-[11px] font-bold leading-4 text-theme-ink sm:text-xs">
                    {title}
                  </p>
                  <p className="text-[11px] font-medium leading-4 text-theme-ink-muted sm:text-xs">
                    {subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: phone + family photo + app card. On desktop it fills
              exactly the height of the text column. */}
          <div className="relative min-w-0 lg:h-full">
            <div className="flex flex-col gap-4 sm:h-[480px] sm:flex-row sm:gap-6 lg:absolute lg:inset-0 lg:h-auto">
              {/* Phone mockup with the real app screen, tilted toward the text */}
              <div className="h-[420px] shrink-0 -rotate-[4deg] self-center rounded-[2rem] bg-theme-ink p-1.5 shadow-2xl shadow-theme-primary-dark/30 [backface-visibility:hidden] sm:-my-[22px] sm:h-[calc(100%+44px)] sm:self-auto lg:-my-[30px] lg:h-[calc(100%+60px)]">
                <div className="relative h-full overflow-hidden rounded-[1.65rem] bg-white">
                  <span className="absolute left-1/2 top-1.5 z-10 h-3.5 w-16 -translate-x-1/2 rounded-full bg-theme-ink" />
                  <img
                    src={APP_SCREEN}
                    alt="Family Protein Planner screen in the EatProtein app"
                    loading="lazy"
                    className="block h-full w-auto max-w-none pt-4 [image-rendering:-webkit-optimize-contrast]"
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="min-h-0 flex-1 overflow-hidden rounded-3xl">
                  <img
                    src={FAMILY_PHOTO}
                    alt="A mother serving her son a protein-rich home meal of chana, rice and roti"
                    loading="lazy"
                    className="w-full object-cover object-center sm:h-full"
                  />
                </div>

                {/* App-only card */}
                <div className="relative shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-theme-primary-deep via-theme-primary-dark to-theme-primary p-4 text-white shadow-soft">
                  <span className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/10" />
                  <span className="pointer-events-none absolute -bottom-12 right-16 h-24 w-24 rounded-full bg-white/5" />

                  <div className="relative flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white p-1.5 shadow-md">
                      <img src={APP_ICON} alt="" className="h-full w-full object-contain" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-theme-accent-gold">
                        Available only on
                      </p>
                      <p className="text-base font-extrabold leading-5">EatProtein App</p>
                    </div>
                  </div>

                  {/* Store buttons, sized to share the card's width */}
                  <div className="relative mt-3 grid grid-cols-2 gap-2.5">
                    {STORE_BUTTONS.map(({ href, Icon, small, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-theme-ink px-3 py-2 text-left text-white ring-1 ring-white/15 transition duration-200 hover:-translate-y-0.5 hover:bg-black"
                      >
                        <Icon size={20} fill="white" className="shrink-0" />
                        <span className="min-w-0 leading-tight">
                          <small className="block truncate text-[8px] uppercase">{small}</small>
                          <b className="block truncate text-sm font-semibold">{label}</b>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
