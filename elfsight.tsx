import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export const ELFSIGHT_APP_ID = "7637c14f-0a56-40b0-abb3-d14055bf52fa";

const WIDGET_CSS = `
  .es-tabs-slider-item .es-rating-container { display: none !important; }
  .es-popup-container, .es-backdrop-container { z-index: 80 !important; pointer-events: auto !important; }
  .es-popup-container * { pointer-events: auto !important; }
  .es-header-component-top { align-items: center; }
`;

type LiveReview = {
  name: string;
  date: string;
  text: string;
  stars: number;
  source: "google" | "website";
};

type Feed = { reviews: LiveReview[]; rating: number; count: number };

let current: Feed | null = null;
const listeners = new Set<() => void>();
const bag = new Map<string, LiveReview>();
let watching = false;

function reviewKey(review: LiveReview) {
  return `${review.name}|${review.text}`;
}

function publish(feed: Feed) {
  current = feed;
  try {
    sessionStorage.setItem("kennedy-reviews-v3", JSON.stringify(feed));
  } catch {
    /* private mode */
  }
  listeners.forEach((notify) => notify());
}

function sameReview(left: LiveReview, right: LiveReview) {
  if (left.name !== right.name) return false;
  const a = left.text.slice(0, 48);
  const b = right.text.slice(0, 48);
  return a.startsWith(b) || b.startsWith(a);
}

function remember(feed: Feed) {
  for (const review of feed.reviews) {
    const existingKey = [...bag.keys()].find((key) => sameReview(bag.get(key) as LiveReview, review));
    if (existingKey) {
      const existing = bag.get(existingKey) as LiveReview;
      if (review.text.length >= existing.text.length) {
        bag.delete(existingKey);
        bag.set(reviewKey(review), review);
      }
      continue;
    }
    bag.set(reviewKey(review), review);
  }
  const reviews = [...bag.values()];
  publish({
    reviews,
    rating: Math.round((reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length) * 10) / 10,
    count: reviews.length,
  });
}

function readCache() {
  if (current) return;
  try {
    const saved = sessionStorage.getItem("kennedy-reviews-v3");
    if (!saved) return;
    const parsed = JSON.parse(saved) as Feed;
    if (Array.isArray(parsed.reviews) && parsed.reviews.length) {
      current = parsed;
      for (const review of parsed.reviews) bag.set(reviewKey(review), review);
    }
  } catch {
    sessionStorage.removeItem("kennedy-reviews-v3");
  }
}

const REVIEW_URLS = [
  "https://service-reviews-ultimate.elfsight.com/data/reviews?uris%5B%5D=ChIJB41dyu4bNxgRQ_t3MiKJ4l4&min_rating=1&page_length=100&order=date",
  "https://service-reviews-ultimate.elfsight.com/data/reviews?uris%5B%5D=http%3A%2F%2Fservice-reviews.self-managed%3Ftoken%3Dd8ae0f7fb56d024ba00cd804375e7ea1e4df9da7deb9ec2bc5d64bb31502f4d9&min_rating=1&page_length=100&order=date",
];

function relativeDate(unix: number) {
  const delta = Math.max(0, Date.now() / 1000 - unix);
  if (delta < 90) return "Just now";
  if (delta < 3600) return `${Math.max(1, Math.round(delta / 60))} minutes ago`;
  if (delta < 86400) return `${Math.max(1, Math.round(delta / 3600))} hours ago`;
  if (delta < 86400 * 21) return `${Math.round(delta / 86400)} days ago`;
  return new Date(unix * 1000).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function fromApi(item: {
  reviewer_name?: string | null;
  rating?: number;
  text?: string | null;
  published_at?: number;
  supplier?: string;
}) {
  const text = (item.text || "").replace(/\s+/g, " ").trim();
  if (!text) return null;
  const review: LiveReview = {
    name: (item.reviewer_name || "Customer").replace(/\s+/g, " ").trim(),
    date: item.published_at ? relativeDate(item.published_at) : "",
    text,
    stars: Math.max(1, Math.min(5, Math.round(Number(item.rating) || 5))),
    source: item.supplier === "google" ? "google" : "website",
  };
  return review;
}

async function fetchLive() {
  const lists = await Promise.all(
    REVIEW_URLS.map(async (url) => {
      try {
        const response = await fetch(url);
        if (!response.ok) return [];
        const json = (await response.json()) as { result?: { data?: Parameters<typeof fromApi>[0][] } };
        return json.result?.data || [];
      } catch {
        return [];
      }
    }),
  );
  const reviews = lists
    .flat()
    .sort((a, b) => (b.published_at || 0) - (a.published_at || 0))
    .map((item) => fromApi(item))
    .filter((item): item is LiveReview => Boolean(item));
  if (!reviews.length) return null;
  const rating = reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length;
  return { reviews, rating: Math.round(rating * 10) / 10, count: reviews.length };
}

function tuckWidget(root: ShadowRoot) {
  const host = document.getElementById("elfsight-host");
  if (!host || host.dataset.ready === "1" || host.dataset.writing === "1") return;
  if (!root.querySelector("button.es-header-write-review-button")) return;
  host.dataset.ready = "1";
  host.className = "fixed bottom-4 left-3 z-30 max-w-[11rem]";
  if (root.querySelector("style[data-kennedy-collapse]")) return;
  const style = document.createElement("style");
  style.dataset.kennedyCollapse = "1";
  style.textContent = ".es-main-container, .es-widget-title-container { height: 0 !important; overflow: hidden !important; margin: 0 !important; }";
  root.appendChild(style);
}

function ensureWatch() {
  if (watching || typeof window === "undefined") return;
  watching = true;
  const pull = async () => {
    const root = widgetRoot();
    if (root) tuckWidget(root);
    const scraped = readFeed();
    if (scraped) remember(scraped);
    const live = await fetchLive();
    if (live) remember(live);
  };
  void pull();
  window.setInterval(() => void pull(), 15000);
}

export function useLiveReviews() {
  const [feed, setFeed] = useState<Feed | null>(null);
  useEffect(() => {
    readCache();
    setFeed(current);
    const notify = () => setFeed(current);
    listeners.add(notify);
    ensureWatch();
    return () => {
      listeners.delete(notify);
    };
  }, []);
  return feed;
}

function useAutoSlide(length: number, perView: number, paused: boolean) {
  const [index, setIndex] = useState(0);
  const max = Math.max(0, length - perView);
  useEffect(() => {
    if (max <= 0 || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current >= max ? 0 : current + 1));
    }, 4200);
    return () => window.clearInterval(timer);
  }, [max, paused]);
  useEffect(() => {
    setIndex((current) => Math.min(current, max));
  }, [max]);
  return { index, setIndex, max };
}

function paint(root: ShadowRoot | Document) {
  if (root.querySelector("style[data-kennedy-elfsight]")) return;
  const style = document.createElement("style");
  style.dataset.kennedyElfsight = "1";
  style.textContent = WIDGET_CSS;
  root.appendChild(style);
}

function widgetRoot() {
  return document.querySelector(".es-embed-root")?.shadowRoot ?? null;
}

function readFeed() {
  const root = widgetRoot();
  if (!root) return null;
  const seen = new Set<string>();
  const reviews: LiveReview[] = [];
  root.querySelectorAll(".es-review-container").forEach((card) => {
    const name = (card.querySelector(".es-review-author-name")?.textContent || "Guest").replace(/\s+/g, " ").trim();
    const date = (card.querySelector(".es-review-info-date")?.textContent || "").replace(/\s+/g, " ").trim();
    const text = (card.querySelector(".es-review-content-text-container")?.textContent || "").replace(/\s+/g, " ").trim();
    const label = card.querySelector(".es-review-content-rating")?.getAttribute("aria-label") || "";
    const stars = Math.max(1, Math.min(5, Math.round(Number(label.match(/([\d.]+)/)?.[1] || 5))));
    const key = `${name}|${text}`;
    if (!text || seen.has(key)) return;
    seen.add(key);
    reviews.push({ name, date, text, stars, source: "website" });
  });
  if (!reviews.length) return null;
  const rating = Number(root.querySelector(".es-header-rating-container .es-rating-value")?.textContent || 5);
  const count = Number(root.querySelector(".es-header-rating-container")?.textContent?.match(/\((\d+)\)/)?.[1] || reviews.length);
  return { reviews, rating: Number.isFinite(rating) ? rating : 5, count };
}

function openWriteReview() {
  const host = document.getElementById("elfsight-host");
  if (host) {
    host.dataset.writing = "1";
    host.className = "fixed inset-0 z-[70]";
    host.style.opacity = "1";
    host.style.pointerEvents = "none";
  }
  const root = widgetRoot();
  if (root && !root.querySelector("style[data-kennedy-collapse]")) {
    const style = document.createElement("style");
    style.dataset.kennedyCollapse = "1";
    style.textContent = ".es-main-container, .es-widget-title-container { height: 0 !important; overflow: hidden !important; margin: 0 !important; }";
    root.appendChild(style);
  }
  root?.querySelector<HTMLElement>("button.es-header-write-review-button")?.click();
}

const FEATURABLE_ID = "featurable-8d0ef02b-e5ad-4b27-af94-f2aa36e67c55";

export function ElfsightReviews({ className = "" }: { className?: string }) {
  useEffect(() => {
    document.querySelector("script[data-featurable]")?.remove();
    const script = document.createElement("script");
    script.src = "https://featurable.com/assets/bundle.js";
    script.defer = true;
    script.dataset.featurable = "1";
    script.charset = "UTF-8";
    document.body.appendChild(script);
  }, []);

  return (
    <div className={className}>
      <div id={FEATURABLE_ID} data-featurable-async />
    </div>
  );
}

function GoldStars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5 text-[#e2b15a]" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 20 20" className={`h-4 w-4 ${index < Math.round(value) ? "fill-[#e2b15a]" : "fill-transparent"}`} aria-hidden>
          <path stroke="#e2b15a" strokeWidth="1.2" d="m10 1.8 2.2 4.6 5 .7-3.6 3.5.9 5.1L10 13.3 5.5 15.7l.9-5.1L2.8 7.1l5-.7L10 1.8z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-label="Google">
      <path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7C21.6 18.8 23 15.8 23 12.3z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.2-6.9-5.1H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.1 14.3A7.2 7.2 0 0 1 4.7 12c0-.8.1-1.6.4-2.3V6.6H1.3A12 12 0 0 0 0 12c0 1.9.5 3.8 1.3 5.4l3.8-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l3.8 3.1C6.1 7 8.8 4.8 12 4.8z" />
    </svg>
  );
}

export function ReviewShowcase() {
  const feed = useLiveReviews();
  const reviews = feed?.reviews ?? [];
  const rating = feed?.rating ?? 5;
  const count = feed?.count ?? 0;
  const [perView, setPerView] = useState(1);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const apply = () => {
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      const mid = window.matchMedia("(min-width: 700px)").matches;
      setPerView(wide ? 3 : mid ? 2 : 1);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const { index, setIndex, max } = useAutoSlide(reviews.length, perView, paused || open !== null);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center">
      <div className="flex w-full max-w-[220px] shrink-0 flex-col items-center text-center">
        <img src="/logo.png" alt="" className="h-20 w-20 rounded-full object-cover" />
        <p className="mt-3 text-sm font-semibold">Kennedy Adventures Tanzania</p>
        <div className="mt-2">
          <GoldStars value={rating} />
        </div>
        <p className="mt-1 text-xs text-muted">{count || reviews.length} reviews</p>
        <button
          type="button"
          onClick={openWriteReview}
          className="mt-3 inline-flex h-9 items-center rounded-full border border-ink/25 px-4 text-sm"
        >
          Write a review
        </button>
      </div>
      <div
        className="relative w-full min-w-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {reviews.length === 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((item) => (
              <div key={item} className="h-52 animate-pulse rounded-2xl border border-[#e2b15a]/40 bg-[#efe6d4]/40" />
            ))}
          </div>
        ) : null}
        {max > 0 ? (
          <button
            type="button"
            aria-label="Previous reviews"
            onClick={() => setIndex((current) => Math.max(0, current - 1))}
            className="absolute top-1/2 left-0 z-10 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#e2b15a]/50 bg-paper"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        ) : null}
        <div className="overflow-hidden">
          <ul
            className="flex"
            style={{ transform: `translateX(-${index * (100 / perView)}%)`, transition: "transform 500ms ease" }}
          >
            {reviews.map((review) => {
              const key = reviewKey(review);
              const expanded = open === key;
              return (
                <li key={key} className="min-w-0 shrink-0 px-2" style={{ flex: `0 0 ${100 / perView}%` }}>
                  <article className="relative flex h-full min-h-52 flex-col rounded-2xl border border-[#e2b15a]/80 bg-paper p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#efe6d4] text-sm font-semibold text-ink">
                        {review.name.slice(0, 1)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{review.name}</p>
                        <p className="text-xs text-muted">{review.date}</p>
                      </div>
                      {review.source === "google" ? <GoogleMark /> : null}
                    </div>
                    <div className="mt-2">
                      <GoldStars value={review.stars} />
                    </div>
                    <p className={`mt-2 text-sm leading-relaxed ${expanded ? "" : "line-clamp-4"}`}>{review.text}</p>
                    <button type="button" onClick={() => setOpen(expanded ? null : key)} className="mt-3 text-left text-sm text-muted">
                      {expanded ? "Show less" : "Read more"}
                    </button>
                    <Quote className="absolute right-4 bottom-4 h-5 w-5 text-[#e2b15a]/70" aria-hidden />
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
        {max > 0 ? (
          <button
            type="button"
            aria-label="Next reviews"
            onClick={() => setIndex((current) => Math.min(max, current + 1))}
            className="absolute top-1/2 right-0 z-10 grid h-8 w-8 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#e2b15a]/50 bg-paper"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      </div>
    </div>
  );
}

export function AboutLiveReviews() {
  const feed = useLiveReviews();
  const reviews = feed?.reviews ?? [];
  const [perView, setPerView] = useState(1);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const { index, setIndex, max } = useAutoSlide(reviews.length, perView, paused || open !== null);

  useEffect(() => {
    const apply = () => setPerView(window.matchMedia("(min-width: 700px)").matches ? 2 : 1);
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  return (
    <div className="mt-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[#f6f1e7]/70">{feed ? `${feed.count || reviews.length} reviews` : "Loading reviews"}</p>
        <button
          type="button"
          onClick={openWriteReview}
          className="inline-flex h-9 items-center rounded-full border border-[#e2b15a]/70 px-4 text-sm text-[#e2b15a]"
        >
          Write a review
        </button>
      </div>
      <div className="relative mt-4" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {reviews.length === 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1].map((item) => (
              <div key={item} className="h-40 animate-pulse rounded-[1.2rem] bg-white/10" />
            ))}
          </div>
        ) : (
          <>
            {max > 0 ? (
              <button
                type="button"
                aria-label="Previous reviews"
                onClick={() => setIndex((current) => (current <= 0 ? max : current - 1))}
                className="absolute top-1/2 left-0 z-10 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#e2b15a]/50 bg-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            ) : null}
            <div className="overflow-hidden">
              <ul className="flex" style={{ transform: `translateX(-${index * (100 / perView)}%)`, transition: "transform 500ms ease" }}>
                {reviews.map((review) => {
                  const key = reviewKey(review);
                  const expanded = open === key;
                  return (
                    <li key={key} className="min-w-0 shrink-0 px-2" style={{ flex: `0 0 ${100 / perView}%` }}>
                      <article className="h-full rounded-[1.2rem] border border-white/15 bg-white/5 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold">{review.name}</p>
                            <p className="text-xs text-[#f6f1e7]/55">{review.date}</p>
                          </div>
                          {review.source === "google" ? <GoogleMark /> : null}
                        </div>
                        <div className="mt-2">
                          <GoldStars value={review.stars} />
                        </div>
                        <p className={`mt-3 text-sm leading-relaxed text-[#f6f1e7]/85 ${expanded ? "" : "line-clamp-4"}`}>{review.text}</p>
                        <button type="button" onClick={() => setOpen(expanded ? null : key)} className="mt-3 text-sm text-[#e2b15a]">
                          {expanded ? "Show less" : "Read more"}
                        </button>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>
            {max > 0 ? (
              <button
                type="button"
                aria-label="Next reviews"
                onClick={() => setIndex((current) => (current >= max ? 0 : current + 1))}
                className="absolute top-1/2 right-0 z-10 grid h-8 w-8 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#e2b15a]/50 bg-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
