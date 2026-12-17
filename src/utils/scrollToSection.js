// Scroll to a Home page section below the sticky header, and keep it there
// while the page is still settling.
//
// Why the "settle" part: when the user comes from another page, Home is
// rendered fresh and its images load after the first scroll. Each image that
// loads above the section pushes the section down, so a one-off scroll stops
// too early (the previous section is still showing). For a short time after
// the scroll we watch the page height and line the section up again whenever
// it changes. Any scroll by the user (wheel, touch, keys, scrollbar drag)
// stops the correction at once.

const SETTLE_MS = 2500;
const EXTRA_OFFSET = 0; // gap between the header and the section top

function getTargetTop(section) {
  const header = document.querySelector("header");
  const headerHeight = header?.getBoundingClientRect().height ?? 0;

  return Math.max(
    0,
    Math.round(
      window.scrollY +
        section.getBoundingClientRect().top -
        headerHeight -
        EXTRA_OFFSET
    )
  );
}

let cancelActive = null;

/**
 * @param {string} id               element id of the section
 * @param {object} [options]
 * @param {boolean} [options.smooth=true]  animate the first scroll
 * @returns {boolean} whether the section was found
 */
export function scrollToSection(id, { smooth = true } = {}) {
  if (!id) return false;

  const section = document.getElementById(id);
  if (!section) {
    console.warn(`scrollToSection: section "${id}" was not found.`);
    return false;
  }

  // A newer request replaces any correction still running.
  cancelActive?.();

  let target = getTargetTop(section);
  window.scrollTo({ top: target, left: 0, behavior: smooth ? "smooth" : "instant" });

  let stopped = false;
  let frame = 0;

  const realign = () => {
    if (stopped || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (stopped) return;
      const next = getTargetTop(section);
      if (Math.abs(next - target) > 1) {
        target = next;
        // Keep animating if the first scroll was smooth and is still running;
        // otherwise snap so the section stays put while content loads.
        window.scrollTo({ top: target, left: 0, behavior: smooth ? "smooth" : "instant" });
      }
    });
  };

  const observer =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(realign) : null;
  observer?.observe(document.body);

  // Images that finish loading also move the section (load does not bubble,
  // so listen in the capture phase).
  document.addEventListener("load", realign, true);

  const userEvents = ["wheel", "touchstart", "keydown", "mousedown"];
  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (frame) cancelAnimationFrame(frame);
    observer?.disconnect();
    document.removeEventListener("load", realign, true);
    userEvents.forEach((name) =>
      window.removeEventListener(name, stop, { capture: true })
    );
    window.clearTimeout(timer);
    if (cancelActive === stop) cancelActive = null;
  };

  userEvents.forEach((name) =>
    window.addEventListener(name, stop, { capture: true, passive: true })
  );
  const timer = window.setTimeout(stop, SETTLE_MS);
  cancelActive = stop;

  return true;
}
