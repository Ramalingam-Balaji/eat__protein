import { Apple, ArrowRight, Play } from "lucide-react";
import SectionTag from "./SectionTag";

export default function AppPromo() {
  return (
    <section id="app-promo" className="scroll-mt-20 bg-white px-3 pb-6 sm:px-5 sm:pb-8 lg:pb-10">
      {/* Same container as the Family Protein Planner section. No bottom
          padding, so the phones sit on the container's bottom edge. */}
      <div className="relative mx-auto grid w-full max-w-7xl items-center overflow-hidden rounded-3xl border border-theme-border/80 bg-gradient-to-br from-theme-surface via-white to-theme-sparkle-soft px-5 shadow-lg shadow-theme-primary/5 sm:px-8 lg:grid-cols-[48%_52%] lg:px-10">
        <div className="py-6 sm:py-8 lg:py-10">
          <SectionTag>EatProtein App</SectionTag>
          <h2 className="mt-3 text-[28px] font-bold leading-[1.1] text-theme-ink sm:text-[34px]">
            Your Nutrition Companion
            <br />
            <span className="text-theme-primary">Anywhere, Anytime</span>
          </h2>
          <p className="mt-3 max-w-[520px] text-base font-medium leading-6 text-theme-ink/85">
            Explore food options, track your nutrition, get personalized
            recommendations and more — all in the EatProtein app.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {/* App Store */}
            <a
              href="https://apps.apple.com/in/app/eat-protein/id6636532383"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-theme-ink px-5 py-2.5 text-left text-white transition duration-200 hover:-translate-y-1 hover:bg-theme-primary-deep"
            >
              <Apple size={24} fill="white" />

              <span>
                <small className="block text-[8px]">Download on the</small>

                <b className="text-sm font-semibold">App Store</b>
              </span>
            </a>

            {/* Google Play */}
            <a
              href="https://play.google.com/store/apps/details?id=com.mannschaft.eatprotien"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-theme-ink px-5 py-2.5 text-left text-white transition duration-200 hover:-translate-y-1 hover:bg-theme-primary-deep"
            >
              <Play size={22} fill="white" />

              <span>
                <small className="block text-[8px]">GET IT ON</small>

                <b className="text-sm font-semibold">Google Play</b>
              </span>
            </a>
          </div>
        </div>
        <div className="relative h-[240px] pt-4 sm:h-[300px] md:h-[350px]">
          {/* Phones only (transparent background), sitting on the section edge */}
          <img
            src="/assets/app-phones-cutout.webp"
            alt="EatProtein mobile app"
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 left-1/2 h-[calc(100%-1rem)] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_20px_30px_rgb(0_75_69/0.18)]"
          />
        </div>
      </div>
    </section>
  );
}
