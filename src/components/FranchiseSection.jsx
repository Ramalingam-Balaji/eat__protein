import {
  ArrowRight,
  BarChart3,
  Headphones,
  MapPin,
  Store,
  WalletCards,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { FRANCHISE_FEATURES } from "../data/homeData";
import SectionTag from "./SectionTag";

const icons = {
  map: MapPin,
  store: Store,
  support: Headphones,
  chart: BarChart3,
  income: WalletCards,
};

export default function FranchiseSection() {
  const navigate = useNavigate();

  return (
    <section id="franchise" className="scroll-mt-20 bg-theme-surface px-10 py-9">
      <div className="mx-auto grid max-w-[1450px] items-center gap-6 lg:grid-cols-[48%_52%]">
        {/* Left side: Franchise details */}
        <div>
          <SectionTag orange>Business Opportunity</SectionTag>

          <h2 className="mt-3 text-[28px] font-bold leading-tight text-theme-ink sm:text-[34px]">
            EatProtein
            <br />
            <span className="text-theme-primary">Franchise Opportunity</span>
          </h2>

          <p className="mt-3 max-w-[500px] text-base font-medium leading-6 text-theme-ink/85">
            Be a part of a growing movement towards healthier communities. Get
            exclusive area rights, support and earn with every order placed from
            stores in your area.
          </p>

          {/* Franchise features */}
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {FRANCHISE_FEATURES.map((item) => {
              const Icon = icons[item.icon];

              if (!Icon) return null;

              return (
                <div key={item.title} className="text-center">
                  <div className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-theme-border bg-white text-theme-primary shadow-sm">
                    <Icon size={17} />
                  </div>

                  <p className="mt-2 text-xs font-semibold text-theme-ink">
                    {item.title}
                  </p>

                  <p className="mt-1 text-[12px] font-medium text-theme-ink-muted">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Navigate to the Franchise page */}
          <button
            type="button"
            onClick={() => navigate("/franchise")}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-theme-accent px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-theme-accent-hover hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-theme-accent-gold focus:ring-offset-2"
          >
            Send Franchise Inquiry
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Right side: Franchise image */}
        <div className="overflow-hidden rounded-2xl shadow-md">
          <img
            src="/assets/franchise-store.webp"
            alt="EatProtein franchise store"
            className="h-[240px] w-full object-cover md:h-[400px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
