import { useLayoutEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, AlertTriangle } from "lucide-react";

// Shared layout for every legal / policy page (Terms, Privacy, Food Safety…).
// Each page passes its hero text and a list of sections; this component keeps
// the theme and UI identical across all of them.

export const colorStyles = {
  green: {
    icon: "bg-theme-surface-alt text-theme-primary",
    text: "text-theme-primary",
    badge: "bg-theme-surface-alt text-theme-primary border-theme-border",
  },
  blue: {
    icon: "bg-theme-sparkle-soft text-theme-primary",
    text: "text-theme-primary",
    badge: "bg-theme-sparkle-soft text-theme-primary border-theme-sparkle-border",
  },
  orange: {
    icon: "bg-theme-accent-soft text-theme-accent",
    text: "text-theme-accent-hover",
    badge: "bg-theme-accent-soft text-theme-accent-hover border-theme-accent-border",
  },
  purple: {
    icon: "bg-theme-surface text-theme-ink",
    text: "text-theme-ink",
    badge: "bg-theme-surface text-theme-ink border-theme-border",
  },
};

const COLOR_CYCLE = ["green", "blue", "orange", "purple"];

function linkProps(href) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

function Paragraphs({ items }) {
  return items?.map((para, idx) => (
    <p
      key={idx}
      className="text-base font-medium leading-7 text-theme-ink-muted sm:leading-8"
    >
      {para}
    </p>
  ));
}

function CheckList({ items, textClass }) {
  return (
    <ul className="mt-2 space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-base font-medium leading-7 text-theme-ink"
        >
          <CheckCircle2 size={17} className={`mt-1.5 shrink-0 ${textClass}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ContactCards({ items }) {
  return (
    <div className="mt-2 grid gap-4 sm:grid-cols-2">
      {items.map((item, idx) => {
        const ContactIcon = item.icon;
        const styles = colorStyles[COLOR_CYCLE[idx % COLOR_CYCLE.length]];
        return (
          <div
            key={item.label}
            className="flex items-start gap-3 rounded-2xl border border-theme-border/60 bg-white p-4 shadow-sm"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
            >
              <ContactIcon size={18} strokeWidth={1.9} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-theme-primary">
                {item.label}
              </p>
              <div className="mt-1 space-y-0.5">
                {item.links.map((link) =>
                  link.href?.startsWith("/") ? (
                    <Link
                      key={link.value}
                      to={link.href}
                      className="block break-words text-base font-medium leading-7 text-theme-ink hover:text-theme-primary"
                    >
                      {link.value}
                    </Link>
                  ) : link.href ? (
                    <a
                      key={link.value}
                      href={link.href}
                      {...linkProps(link.href)}
                      className="block break-words text-base font-medium leading-7 text-theme-ink hover:text-theme-primary"
                    >
                      {link.value}
                    </a>
                  ) : (
                    <p
                      key={link.value}
                      className="text-base font-medium leading-7 text-theme-ink"
                    >
                      {link.value}
                    </p>
                  )
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Section fields (all optional except id, icon, title):
 *   paragraphs, details [{label, value, href}], subsections [{heading, body, list}],
 *   list, after (paragraphs after the list), warning, note, contact [{icon, label, links}]
 */
export default function PolicyPage({
  badge,
  titleLead,
  titleAccent,
  intro,
  meta,
  sections,
  children,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  // Set when the page was opened from the store registration form.
  const fromRegistration = Boolean(location.state?.fromRegistration);

  // Always open a policy page at the top (also when opened from the app or
  // after a reload), unless the link points at a section with #id.
  useLayoutEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  const numbered = sections.map((section, idx) => ({
    ...section,
    color: section.color ?? COLOR_CYCLE[idx % COLOR_CYCLE.length],
    number: String(idx + 1).padStart(2, "0"),
  }));

  return (
    <main className="min-h-screen bg-white text-theme-ink">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-theme-surface via-white to-theme-surface-alt px-5 py-10 sm:py-12 lg:py-14">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-theme-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-theme-sparkle/15 blur-3xl" />

        {fromRegistration && (
          <div className="relative mx-auto mb-6 max-w-6xl">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-xl border border-theme-border bg-white px-4 py-2 text-sm font-semibold text-theme-ink shadow-sm transition hover:border-theme-primary hover:text-theme-primary"
            >
              <ArrowLeft size={16} />
              Back to registration
            </button>
          </div>
        )}

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-theme-border bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-theme-primary shadow-sm sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-theme-sparkle" />
            {badge}
          </span>

          <h1 className="mt-5 text-[40px] font-extrabold leading-[1.08] tracking-tight text-theme-ink sm:text-[52px]">
            {titleLead} <span className="text-theme-primary">{titleAccent}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-7 text-theme-ink-muted sm:text-lg">
            {intro}
          </p>

          {meta?.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-theme-ink-muted">
              {meta.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span className="hidden h-1 w-1 rounded-full bg-theme-border-strong sm:block" />
                  )}
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-theme-sparkle" />
                    {item}
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="border-b border-theme-border/60 bg-white px-5 py-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-theme-primary">
            Quick navigation
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {numbered.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-xl border border-theme-border/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-theme-ink-muted transition hover:border-theme-primary hover:bg-theme-surface hover:text-theme-primary"
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-5 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-12 sm:space-y-14">
          {numbered.map((section) => {
            const Icon = section.icon;
            const styles = colorStyles[section.color];

            return (
              <article key={section.id} id={section.id} className="scroll-mt-20">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${styles.icon}`}
                  >
                    <Icon size={22} strokeWidth={1.9} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-7 items-center rounded-full border px-2.5 text-xs font-bold ${styles.badge}`}
                      >
                        {section.number}
                      </span>
                      <h2 className="text-[28px] font-bold leading-tight tracking-tight text-theme-ink sm:text-[32px]">
                        {section.title}
                      </h2>
                    </div>

                    <div className="mt-4 space-y-4">
                      <Paragraphs items={section.paragraphs} />

                      {section.details && (
                        <dl className="grid gap-3 rounded-2xl border border-theme-border/60 bg-theme-surface/70 p-4 shadow-sm sm:grid-cols-2 sm:p-5">
                          {section.details.map((item) => (
                            <div key={item.label}>
                              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-theme-primary">
                                {item.label}
                              </dt>
                              <dd className="mt-1 text-base font-medium leading-7 text-theme-ink">
                                {item.href ? (
                                  <a
                                    href={item.href}
                                    {...linkProps(item.href)}
                                    className="break-words hover:text-theme-primary"
                                  >
                                    {item.value}
                                  </a>
                                ) : (
                                  item.value
                                )}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {section.subsections?.map((sub) => (
                        <div
                          key={sub.heading}
                          className="rounded-2xl border border-theme-border/60 bg-theme-surface/70 p-5 sm:p-6"
                        >
                          <h3 className="text-lg font-bold text-theme-ink">{sub.heading}</h3>
                          {sub.body && (
                            <p className="mt-2 text-base font-medium leading-7 text-theme-ink-muted sm:leading-8">
                              {sub.body}
                            </p>
                          )}
                          {sub.list && <CheckList items={sub.list} textClass={styles.text} />}
                        </div>
                      ))}

                      {section.list && <CheckList items={section.list} textClass={styles.text} />}

                      {section.contact && <ContactCards items={section.contact} />}

                      <Paragraphs items={section.after} />

                      {section.warning && (
                        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-theme-accent-border bg-theme-accent-soft/80 p-4">
                          <AlertTriangle size={20} className="mt-1 shrink-0 text-theme-accent" />
                          <p className="text-base font-medium leading-7 text-theme-ink">
                            <span className="font-bold text-theme-accent-hover">Important: </span>
                            {section.warning}
                          </p>
                        </div>
                      )}

                      {section.note && (
                        <div className="mt-4 rounded-2xl border border-theme-border/60 bg-theme-surface/70 p-4 text-base font-medium leading-7 text-theme-ink-muted shadow-sm">
                          <span className={`font-bold ${styles.text}`}>Note: </span>
                          {section.note}
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Extra page content (e.g. a support form) */}
      {children}
    </main>
  );
}
