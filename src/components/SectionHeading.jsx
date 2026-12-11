import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  title,
  subtitle,
  link = "/food-stores",
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
      <div className="min-w-0">
        <h2 className="text-xl font-bold leading-tight text-theme-ink sm:text-2xl">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1.5 text-sm font-medium leading-5 text-theme-ink-muted sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {link && (
        <Link
          to={link}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-theme-primary transition hover:bg-theme-surface sm:px-3.5 sm:text-sm"
        >
          <span>View All</span>

          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
