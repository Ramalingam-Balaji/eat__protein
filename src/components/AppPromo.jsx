import { Apple, ArrowRight, Play } from "lucide-react";
import SectionTag from "./SectionTag";

export default function AppPromo() {
  return (
    <section id="app-promo" className="scroll-mt-20 bg-theme-surface px-5">
      <div className="mx-auto grid max-w-[1400px] items-center overflow-hidden rounded-2xl lg:grid-cols-[48%_52%]">
        <div className="px-1 py-5 lg:px-4">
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
        <div className="relative h-[160px] md:h-[350px]">
          <img
            src="/assets/app-phones.webp"
            alt="EatProtein mobile app"
            loading="lazy"
            decoding="async"
            className="absolute bottom-0 right-0 h-full w-full object-cover object-left"
          />
        </div>
      </div>
    </section>
  );
}
