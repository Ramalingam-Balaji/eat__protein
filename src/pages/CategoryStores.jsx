
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  Clock3,
  MapPin,
  Search,
  Star,
  Bike,
  Leaf,
  Tag,
} from "lucide-react";

import { FOOD_STORE_CATEGORIES } from "../data/foodStoresData";

export default function CategoryStores() {
  const { category: categorySlug } = useParams();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const category = FOOD_STORE_CATEGORIES[categorySlug];

  const filteredStores = useMemo(() => {
    if (!category) return [];

    const query = search.trim().toLowerCase();

    if (!query) return category.stores;

    return category.stores.filter((store) =>
      `${store.name} ${store.description}`
        .toLowerCase()
        .includes(query)
    );
  }, [category, search]);

  if (!category) {
    return (
      <main className="flex min-h-[calc(60vh/var(--app-zoom,1))] flex-col items-center justify-center bg-theme-surface px-5 text-center">
        <Leaf size={44} className="text-theme-primary" />
        <h1 className="mt-4 text-3xl font-extrabold text-theme-ink">
          Category not found
        </h1>
        <p className="mt-2 text-base font-medium text-theme-ink-muted">
          Please select a valid food category.
        </p>
        <button
          onClick={() => navigate("/food-stores")}
          className="mt-5 rounded-xl bg-theme-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-theme-primary-hover"
        >
          Browse Food Stores
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-10">
      {/* Category header */}
      <header className="sticky top-0 z-30 border-b border-theme-border/60 bg-white/95 backdrop-blur">
        <div className="mx-auto flex min-h-[76px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-theme-surface text-theme-primary transition hover:bg-theme-surface-alt"
          >
            <ArrowLeft size={23} />
          </button>

          {searchOpen ? (
            <input
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`Search ${category.name} stores`}
              aria-label="Search stores"
              className="min-w-0 flex-1 rounded-xl border border-theme-border bg-theme-surface px-4 py-3 text-sm font-medium text-theme-ink outline-none focus:border-theme-primary"
            />
          ) : (
            <h1 className="flex-1 text-center text-2xl font-extrabold text-theme-ink sm:text-3xl">
              {category.name}
            </h1>
          )}

          <button
            type="button"
            onClick={() => {
              setSearchOpen((open) => !open);
              setSearch("");
            }}
            aria-label={searchOpen ? "Close search" : "Search stores"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-theme-surface text-theme-primary transition hover:bg-theme-surface-alt"
          >
            <Search size={21} />
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] space-y-7 px-4 py-5 sm:space-y-9 sm:px-6 sm:py-7">
        {/* Two promotional banners */}
        <section aria-label={`${category.name} promotions`}>
          <div className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-2 lg:overflow-visible">
            {category.banners.map((banner, index) => (
              <article
                key={banner.id}
                className="group relative min-h-[235px] w-full shrink-0 snap-start overflow-hidden rounded-2xl bg-theme-primary-dark sm:min-h-[275px] lg:min-w-0"
              >
                <img
                  src={banner.image}
                  alt={`${category.name} food promotion`}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-theme-primary-deep/95 via-theme-primary-dark/75 to-transparent" />

                <div className="relative flex min-h-[235px] max-w-[82%] flex-col items-start justify-center p-5 sm:min-h-[275px] sm:p-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold text-white ring-1 ring-white/20 sm:text-xs">
                    <Leaf size={14} />
                    EatProtein
                  </span>

                  <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                    {banner.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-xs font-medium leading-5 text-white/90 sm:text-sm">
                    {banner.subtitle}
                  </p>

                  <a
                    href="#category-stores"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-theme-accent px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-theme-accent-hover sm:text-sm"
                  >
                    {banner.button}
                    <ChevronRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-2 flex justify-center gap-1.5 lg:hidden">
            {category.banners.map((banner, index) => (
              <span
                key={banner.id}
                className={`h-2 rounded-full ${
                  index === 0 ? "w-5 bg-theme-primary" : "w-2 bg-theme-border"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Store list */}
        <section id="category-stores" className="scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-[28px] font-bold text-theme-ink sm:text-[32px]">
                {category.name} Stores
              </h2>
              <p className="mt-1 text-sm font-medium text-theme-ink-muted">
                Find your favourites near you
              </p>
            </div>

            <span className="rounded-full border border-theme-border/60 bg-theme-surface px-3.5 py-1.5 text-xs font-bold text-theme-primary">
              {filteredStores.length} stores
            </span>
          </div>

          <div className="space-y-4">
            {filteredStores.length > 0 ? (
              filteredStores.map((store) => (
                <Link
                  key={store.name}
                  to={`/food-stores/${categorySlug}/${encodeURIComponent(
                    store.name
                  )}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-theme-border/60 bg-white shadow-sm transition hover:border-theme-border-strong hover:shadow-md sm:flex-row"
                >
                  {/* Store image */}
                  <div className="h-44 w-full shrink-0 overflow-hidden bg-theme-surface sm:h-auto sm:min-h-[150px] sm:w-[185px] md:w-[205px]">
                    <img
                      src={store.image}
                      alt={store.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Store details */}
                  <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-5">
                    <h3 className="text-lg font-bold leading-snug text-theme-ink sm:text-xl">
                      {store.name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-theme-ink-muted">
                      {store.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-theme-ink-muted">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-theme-ink">
                        <Star
                          size={18}
                          fill="#ffca28"
                          className="text-[#eab308]"
                        />
                        {store.rating}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <Bike size={19} className="text-theme-primary" />
                        {store.minutes} mins
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={17} className="text-theme-accent" />
                        {store.distance}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                          store.isOpen
                            ? "border border-theme-sparkle-border bg-theme-sparkle-soft text-theme-primary"
                            : "border border-theme-border bg-theme-surface text-theme-ink-muted"
                        }`}
                      >
                        {store.isOpen ? "Serving Now" : "Closed"}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-xl bg-theme-accent px-3 py-1.5 text-xs font-bold text-white">
                        <Tag size={13} />
                        {store.offer}
                      </span>
                    </div>
                  </div>

                  {/* Delivery details */}
                  <div className="flex items-center justify-between gap-3 border-t border-theme-border/40 px-4 py-3 sm:w-[155px] sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:px-4">
                    <div className="text-left sm:text-right">
                      <p className="text-xs font-bold text-theme-primary">
                        {store.delivery}
                      </p>
                      <p className="mt-1 text-xs font-medium text-theme-ink-muted">
                        Delivery available
                      </p>
                    </div>

                    <ChevronRight
                      size={22}
                      className="shrink-0 text-theme-ink-muted/70 transition group-hover:translate-x-1 group-hover:text-theme-primary"
                    />
                  </div>
                </Link>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-theme-border bg-theme-surface/50 px-5 py-14 text-center">
                <Search
                  size={34}
                  className="mx-auto text-theme-primary"
                />
                <h3 className="mt-3 text-lg font-bold text-theme-ink">
                  No stores found
                </h3>
                <p className="mt-1 text-sm font-medium text-theme-ink-muted">
                  Try a different search term.
                </p>
                <button
                  onClick={() => setSearch("")}
                  className="mt-4 rounded-xl bg-theme-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-theme-primary-hover"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
