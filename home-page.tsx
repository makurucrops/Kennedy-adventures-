import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Mail,
  Map,
  MessageCircle,
  Mountain,
  X,
} from "lucide-react";
import { reasons, trips, type Trip } from "@/data/trips";
import { copy, slug, useLang } from "@/data/lang";
import { SiteChrome, INSTAGRAM, LINKEDIN, YOUTUBE, emailInquiry, openInquiryWhatsApp } from "@/components/site/chrome";
import { AWARD_BODIES, TRIPADVISOR_URL, type AwardBody } from "@/components/site/award-marks";
import { ElfsightReviews } from "@/components/site/elfsight";

const HEROES = [
  { src: "/photos/leopard.jpg", alt: "Leopard resting in warm light", position: "object-[78%_center] sm:object-center" },
  { src: "/photos/kennedy-cruiser.jpg", alt: "Kennedy Adventures vehicle beneath Kilimanjaro", position: "object-[100%_55%] sm:object-[70%_center]" },
  { src: "/photos/lion.jpg", alt: "Lion in the grass at golden hour", position: "object-[50%_40%] sm:object-center" },
  { src: "/photos/hero-bird.jpg", alt: "Superb starling in Tarangire", position: "object-[28%_center] sm:object-[75%_center]" },
];

const REASON_ICONS = [Compass, Map, Mail, Mountain];

const IMPACT = [
  { value: 5, suffix: "", label: "Years of experience" },
  { value: 500, suffix: "+", label: "Happy tourists" },
  { value: 100, suffix: "%", label: "Summit success rate" },
  { value: 24, suffix: "/7", label: "Customer support" },
  { value: 98, suffix: "%", label: "Positive reviews" },
];

function CountUp({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }
    const duration = 1400;
    const began = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - began) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(Math.round(eased * value));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [start, value]);

  return (
    <span className="font-display text-4xl text-gold">
      {current}
      {suffix}
    </span>
  );
}

const FX_CODES = ["USD", "EUR", "GBP", "TZS", "KES", "ZAR", "CHF", "AUD"] as const;

function CurrencyCalculator() {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("1800");
  const [from, setFrom] = useState<(typeof FX_CODES)[number]>("USD");
  const [to, setTo] = useState<(typeof FX_CODES)[number]>("TZS");
  const [rates, setRates] = useState<Record<string, number> | null>(null);
  const [asOf, setAsOf] = useState("");

  useEffect(() => {
    if (!open || rates) return;
    const today = new Date().toISOString().slice(0, 10);
    const cached = localStorage.getItem("kennedy-fx");
    if (cached) {
      try {
        const saved = JSON.parse(cached) as { date?: string; asOf?: string; rates?: Record<string, number> };
        if (saved.date === today && saved.rates) {
          setRates(saved.rates);
          setAsOf(saved.asOf || today);
          return;
        }
      } catch {
        localStorage.removeItem("kennedy-fx");
      }
    }
    fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json")
      .then((response) => response.json())
      .then((data: { date?: string; usd?: Record<string, number> }) => {
        const usd = data.usd ?? {};
        const next: Record<string, number> = {};
        for (const code of FX_CODES) next[code] = code === "USD" ? 1 : Number(usd[code.toLowerCase()]);
        if (FX_CODES.some((code) => !Number.isFinite(next[code]) || next[code] <= 0)) return;
        const dated = data.date || today;
        setRates(next);
        setAsOf(dated);
        localStorage.setItem("kennedy-fx", JSON.stringify({ date: today, asOf: dated, rates: next }));
      })
      .catch(() => undefined);
  }, [open, rates]);

  const value = Number(amount);
  const converted =
    rates && Number.isFinite(value) && rates[from] > 0 && rates[to] > 0 ? (value / rates[from]) * rates[to] : null;

  function money(number: number, code: string) {
    const digits = code === "TZS" || code === "KES" ? 0 : 2;
    return new Intl.NumberFormat("en-US", { style: "currency", currency: code, maximumFractionDigits: digits }).format(number);
  }

  function swap() {
    setFrom(to);
    setTo(from);
  }

  return (
    <section className="px-4 py-12">
      <div className="mx-auto flex w-full max-w-3xl justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group inline-flex items-center gap-4 rounded-full border border-forest/20 bg-ink py-2 pr-2 pl-5 text-paper shadow-[0_12px_30px_rgba(28,20,12,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(28,20,12,0.24)]"
        >
          <span className="text-left">
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-gold uppercase">Live rates</span>
            <span className="block text-sm font-semibold">Currency calculator</span>
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-paper transition group-hover:bg-gold group-hover:text-ink">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <rect x="5" y="3" width="14" height="18" rx="3" />
              <path d="M8 8h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2" />
            </svg>
          </span>
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-0 text-left backdrop-blur-[2px] sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="fx-title">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded-t-[1.75rem] bg-paper p-6 shadow-2xl sm:rounded-[1.75rem] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-widest text-forest uppercase">Before you enquire</p>
                <h2 id="fx-title" className="mt-2 font-display text-4xl font-medium">Currency calculator</h2>
                <p className="mt-2 text-sm text-muted">Package prices are in US dollars. Convert them into your currency. Rates refresh once a day.</p>
              </div>
              <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line">
                <X size={18} />
              </button>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
              <label className="block text-sm">
                Amount
                <input
                  inputMode="decimal"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value.replace(/[^0-9.]/g, ""))}
                  className="mt-1 w-full rounded-2xl border border-line bg-cream/60 px-3 py-3 text-lg outline-none focus:border-forest"
                />
                <select
                  value={from}
                  onChange={(event) => setFrom(event.target.value as (typeof FX_CODES)[number])}
                  className="mt-2 w-full rounded-2xl border border-line bg-paper px-3 py-3"
                >
                  {FX_CODES.map((code) => (
                    <option key={code}>{code}</option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={swap} className="h-11 rounded-full border border-line px-4 text-sm font-semibold">
                Swap
              </button>
              <div className="rounded-2xl bg-forest px-4 py-4 text-paper">
                <p className="text-xs tracking-widest uppercase">You get</p>
                <p className="mt-1 font-display text-3xl">{converted === null ? "—" : money(converted, to)}</p>
                <select
                  value={to}
                  onChange={(event) => setTo(event.target.value as (typeof FX_CODES)[number])}
                  className="mt-3 w-full rounded-xl border border-white/30 bg-white/10 px-3 py-2 text-paper"
                >
                  {FX_CODES.map((code) => (
                    <option key={code} className="text-ink">
                      {code}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted">{asOf ? `Rates for ${asOf}. Updated daily.` : "Loading today’s rates…"}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function HomePage() {
  const lang = useLang((state) => state.lang);
  const text = copy[lang];
  const [hero, setHero] = useState(0);
  const [slogan, setSlogan] = useState(0);
  const [sloganOn, setSloganOn] = useState(true);
  const [selected, setSelected] = useState<Trip | null>(null);
  const [panel, setPanel] = useState<"inquiry" | "chat" | null>(null);
  const [notice, setNotice] = useState("");
  const [award, setAward] = useState<AwardBody | null>(null);
  const [filmOn, setFilmOn] = useState(false);
  const [perView, setPerView] = useState(1);
  const [tripIndex, setTripIndex] = useState(0);
  const [tripAnimate, setTripAnimate] = useState(true);
  const [tripPaused, setTripPaused] = useState(false);
  const whyRef = useRef<HTMLDivElement>(null);
  const impactRef = useRef<HTMLElement>(null);
  const [impactOn, setImpactOn] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const mid = window.matchMedia("(min-width: 640px)");
    const apply = () => setPerView(wide.matches ? 3 : mid.matches ? 2 : 1);
    apply();
    wide.addEventListener("change", apply);
    mid.addEventListener("change", apply);
    return () => {
      wide.removeEventListener("change", apply);
      mid.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    const node = impactRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setImpactOn(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setHero((current) => (current + 1) % HEROES.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fadeTimer = 0;
    const id = window.setInterval(() => {
      if (reduce) {
        setSlogan((current) => (current + 1) % text.slogans.length);
        return;
      }
      setSloganOn(false);
      window.clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => {
        setSlogan((current) => (current + 1) % text.slogans.length);
        setSloganOn(true);
      }, 350);
    }, 5200);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(fadeTimer);
    };
  }, [text.slogans.length]);

  useEffect(() => {
    if (tripPaused) return;
    const id = window.setInterval(() => {
      setTripAnimate(true);
      setTripIndex((current) => current + 1);
    }, 4200);
    return () => window.clearInterval(id);
  }, [tripPaused]);

  useEffect(() => {
    if (tripIndex < trips.length) return;
    const id = window.setTimeout(() => {
      setTripAnimate(false);
      setTripIndex(0);
    }, 700);
    return () => window.clearTimeout(id);
  }, [tripIndex]);

  useEffect(() => {
    const node = whyRef.current;
    if (!node) return;
    const media = window.matchMedia("(max-width: 767px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let paused = false;
    const tick = () => {
      if (!media.matches || reduce.matches || paused) return;
      const card = node.querySelector("article");
      const step = (card?.getBoundingClientRect().width ?? node.clientWidth) + 16;
      const max = node.scrollWidth - node.clientWidth - 8;
      node.scrollTo({ left: node.scrollLeft + step > max ? 0 : node.scrollLeft + step, behavior: "smooth" });
    };
    const start = () => {
      window.clearInterval(timer);
      if (!media.matches || reduce.matches) return;
      timer = window.setInterval(tick, 2800);
    };
    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };
    start();
    media.addEventListener("change", start);
    node.addEventListener("touchstart", pause, { passive: true });
    node.addEventListener("touchend", resume);
    return () => {
      window.clearInterval(timer);
      media.removeEventListener("change", start);
      node.removeEventListener("touchstart", pause);
      node.removeEventListener("touchend", resume);
    };
  }, []);

  function stepTrips(direction: number) {
    setTripAnimate(true);
    setTripIndex((current) => {
      if (direction < 0) return current === 0 ? trips.length - 1 : current - 1;
      return current + 1;
    });
  }

  function onInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const entry = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      travellers: String(data.get("travellers") ?? ""),
      month: String(data.get("month") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    const previous = JSON.parse(localStorage.getItem("kennedy-inquiries") ?? "[]") as unknown[];
    localStorage.setItem("kennedy-inquiries", JSON.stringify([{ ...entry, at: new Date().toISOString() }, ...previous].slice(0, 20)));
    openInquiryWhatsApp(entry);
    void emailInquiry(entry);
    setNotice("Sent. WhatsApp is open with your details, and a copy is on its way to our email.");
    setPanel(null);
  }

  return (
    <SiteChrome>
      <main id="top">
        <section className="relative min-h-screen overflow-hidden text-paper">
          {HEROES.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${slide.position} ${
                index === hero ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-ink/45" />
          <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 sm:bottom-14 sm:left-8 sm:gap-2 sm:opacity-90">
            <a href={TRIPADVISOR_URL} target="_blank" rel="noreferrer" aria-label="#1 Ranked on Tripadvisor">
              <img
                src="/awards/tripadvisor-ranked.png"
                alt=""
                className="h-10 w-10 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] sm:h-16 sm:w-16"
              />
            </a>
            <a href={TRIPADVISOR_URL} target="_blank" rel="noreferrer" aria-label="Tripadvisor Travelers' Choice Awards 2026">
              <img
                src="/awards/travelers-choice-2026.png"
                alt=""
                className="h-12 w-12 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.55)] sm:h-[4.5rem] sm:w-[4.5rem]"
              />
            </a>
          </div>
          <nav aria-label="Social media" className="absolute top-1/2 left-2 z-20 flex -translate-y-1/2 flex-col gap-1.5 sm:left-4 lg:left-auto lg:right-5">
            <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-7 w-7 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25 sm:h-8 sm:w-8">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="currentColor" aria-hidden>
                <path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
              </svg>
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-7 w-7 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25 sm:h-8 sm:w-8">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.4" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="/contacts#follow-us-on-social-media" aria-label="Facebook" className="grid h-7 w-7 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25 sm:h-8 sm:w-8">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="currentColor" aria-hidden>
                <path d="M14.2 8.2V6.7c0-.7.4-.9 1.1-.9H17V3h-2.2C12 3 11 4.4 11 6.6v1.6H9v2.7h2V21h3.2v-9.9h2.2l.4-2.9h-2.6z" />
              </svg>
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-7 w-7 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25 sm:h-8 sm:w-8">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="currentColor" aria-hidden>
                <path d="M5.7 3.3a2.1 2.1 0 1 0 .1 4.2 2.1 2.1 0 0 0-.1-4.2zM4 9h3.4v12H4zm5.6 0H13v1.6h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.3V21H17v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.6z" />
              </svg>
            </a>
          </nav>
          <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-end pr-4 pl-12 pt-28 pb-[30vh] sm:items-center sm:pb-16 lg:px-4">
            <div>
              <div className={`max-w-3xl transition-opacity duration-500 ${sloganOn ? "opacity-100" : "opacity-0"}`}>
                <h1 className="font-display text-4xl leading-tight font-medium sm:text-5xl">
                  {text.slogans[slogan].lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="mt-4 max-w-md text-lg text-cream">{text.slogans[slogan].lead}</p>
              </div>
              <a
                href="#find-your-safari"
                className="mt-6 inline-flex h-12 items-center rounded-full bg-forest px-5 font-semibold text-paper"
              >
                {text.start}
              </a>
              <div className="mt-6 flex gap-2">
                {HEROES.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Show photo ${index + 1}`}
                    onClick={() => setHero(index)}
                    className={`h-2.5 w-2.5 rounded-full ${index === hero ? "bg-paper" : "bg-paper/50"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid md:grid-cols-2" aria-labelledby="journey-title">
          <img
            src="/photos/campfire-night.jpg"
            alt="Guests around a campfire at a safari camp at night"
            className="order-2 h-auto w-full object-cover md:order-1"
          />
          <div className="order-1 flex items-center bg-cream px-6 py-10 sm:px-12 md:order-2 md:py-16 lg:px-16">
            <div className="mx-auto max-w-md text-center">
              <h2 id="journey-title" className="font-display text-4xl leading-tight font-medium sm:text-5xl">
                The journey begins here
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-ink/80">
                You land in Arusha or Moshi. From there the vehicle is yours, and the guide who meets you is the one who stays for the whole trip.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/80">
                The crater, the plains and the mountain are planned for the month you travel. The route is written down before you fly.
              </p>
              <a
                href="#find-your-safari"
                className="mt-8 inline-flex h-11 items-center rounded-full border border-ink/50 px-6 text-xs font-semibold tracking-[0.18em] uppercase"
              >
                {text.start}
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-3xl px-4 py-16 text-center">
          <h2 className="font-display text-4xl font-medium">Let us be your guide across northern Tanzania</h2>
          <p className="mt-4 text-muted">
            Kennedy Adventures Tanzania plans private safaris on the northern circuit, Kilimanjaro climbs and day trips that leave Arusha or Moshi in the morning and return the same evening.
          </p>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-8 md:grid-cols-2">
          <a href="#hiking" className="relative min-h-[28rem] overflow-hidden rounded-card">
            <img src="/photos/stella-point.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-[center_40%]" />
            <span className="absolute inset-0 bg-ink/35" />
            <span className="relative flex h-full items-end p-6 text-paper">
              <span>
                <span className="block font-display text-3xl">Hiking</span>
                <span>Kilimanjaro, Meru and Lengai</span>
              </span>
            </span>
          </a>
          <a href="#find-your-safari" className="relative min-h-[28rem] overflow-hidden rounded-card">
            <img src="/photos/guests.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
            <span className="absolute inset-0 bg-ink/35" />
            <span className="relative flex h-full items-end p-6 text-paper">
              <span>
                <span className="block font-display text-3xl">Tanzania Safari</span>
                <span>Parks, craters and the herds</span>
              </span>
            </span>
          </a>
        </section>

        <section className="px-4 py-16" aria-labelledby="why-title">
          <h2 id="why-title" className="text-center font-display text-4xl font-medium">
            Why travel with Kennedy?
          </h2>
          <div className="relative mx-auto mt-8 w-full max-w-6xl">
            <div className="hidden gap-4 md:grid md:grid-cols-2 xl:grid-cols-4">
              {reasons.map((reason, index) => {
                const Icon = REASON_ICONS[index] ?? Compass;
                return (
                  <div key={reason.title} className="group h-72 [perspective:1000px]">
                    <div className="relative h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                      <article className="absolute inset-0 flex flex-col items-center justify-center rounded-card bg-navy px-6 text-center text-cream [backface-visibility:hidden]">
                        <Icon size={42} className="text-gold" aria-hidden />
                        <p className="mt-5 text-xs font-semibold tracking-widest uppercase">{reason.title}</p>
                        <h3 className="mt-2 font-display text-xl">{reason.kicker}</h3>
                      </article>
                      <article className="absolute inset-0 flex flex-col items-center justify-center rounded-card bg-forest px-6 text-center text-cream [transform:rotateY(180deg)] [backface-visibility:hidden]">
                        <p className="text-xs font-semibold tracking-widest uppercase">{reason.title}</p>
                        <p className="mt-4 text-sm leading-relaxed text-cream/90">{reason.body}</p>
                      </article>
                    </div>
                  </div>
                );
              })}
            </div>
            <div ref={whyRef} className="flex snap-x gap-4 overflow-x-auto scroll-smooth pb-2 md:hidden">
              {reasons.map((reason, index) => {
                const Icon = REASON_ICONS[index] ?? Compass;
                return (
                  <article
                    key={reason.title}
                    className="flex min-h-72 w-[82%] shrink-0 snap-start flex-col items-center justify-center rounded-card bg-navy px-6 py-8 text-center text-cream"
                  >
                    <Icon size={42} className="text-gold" aria-hidden />
                    <p className="mt-5 text-xs font-semibold tracking-widest uppercase">{reason.title}</p>
                    <h3 className="mt-2 font-display text-xl">{reason.kicker}</h3>
                    <p className="mt-2 text-sm text-cream/80">{reason.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPanel("chat")}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-forest px-4 font-semibold text-paper"
            >
              <MessageCircle size={16} />
              Chat online
            </button>
            <button
              type="button"
              onClick={() => setPanel("inquiry")}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-forest px-4 font-semibold text-forest"
            >
              <Mail size={16} />
              Send an inquiry
            </button>
          </div>
        </section>

        <section
          id="find-your-safari"
          className="overflow-hidden px-4 py-8"
          onMouseEnter={() => setTripPaused(true)}
          onMouseLeave={() => setTripPaused(false)}
        >
          <h2 className="text-center font-display text-4xl font-medium">Our popular adventures</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted">
            Starting prices per person. The same packages, with the full note on each one, are on Pricing.
          </p>
          <div className="relative mx-auto mt-6 w-full max-w-6xl">
            <button
              type="button"
              aria-label="Previous packages"
              onClick={() => stepTrips(-1)}
              className="absolute top-1/2 left-0 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next packages"
              onClick={() => stepTrips(1)}
              className="absolute top-1/2 right-0 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="overflow-hidden px-8">
              <ul
                className="flex"
                style={{
                  transform: `translateX(-${tripIndex * (100 / perView)}%)`,
                  transition: tripAnimate ? "transform 700ms ease" : "none",
                }}
              >
                {[...trips, ...trips.slice(0, perView)].map((trip, index) => (
                  <li key={`${trip.id}-${index}`} className="px-2" style={{ flex: `0 0 ${100 / perView}%` }}>
                    <article className="relative h-96 overflow-hidden rounded-card">
                      <img src={trip.image} alt="" className={`absolute inset-0 h-full w-full object-cover ${trip.position}`} />
                      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-transparent to-ink/75" />
                      <div className="relative flex h-full flex-col justify-between p-4 text-paper">
                        <div>
                          <h3 className="font-display text-2xl leading-tight">{trip.title}</h3>
                          <p className="text-sm">{trip.length}</p>
                          <p className="mt-1 text-xs leading-snug text-paper/90">{trip.parks.join(" · ")}</p>
                        </div>
                        <div className="flex items-end justify-between gap-3">
                          <p>
                            <span className="block text-xs">Starts from</span>
                            <span className="text-xl font-semibold">{trip.price}</span>
                            <span className="block text-xs">Per person</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => setSelected(trip)}
                            className="rounded-full border border-paper/80 px-4 py-2 text-sm font-semibold"
                          >
                            View trip
                          </button>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CurrencyCalculator />

        <Section id="hiking" eyebrow="Hiking" title="Three mountains">
          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                title: "Mount Kilimanjaro",
                image: "/photos/kili-karanga.jpg",
                position: "object-[center_32%]",
                meta: "5,895 m · six to eight days",
                body: "Africa’s highest mountain, above Moshi. Most climbs are Machame or Lemosho, with a hotel night before the gate and after the descent. The crew stays with the group from the forest to summit night.",
              },
              {
                title: "Mount Meru",
                image: "/photos/meru-summit.jpg",
                position: "object-[center_62%]",
                meta: "4,562 m · three or four days",
                body: "The peak you can see from Arusha, inside Arusha National Park. It stands as its own climb, or as preparation before Kilimanjaro. The summit ridge is narrow, and the lower forest holds colobus.",
              },
              {
                title: "Mount Ol Doinyo Lengai",
                image: "/photos/lengai-peak.jpg",
                position: "object-[center_40%]",
                meta: "2,960 m · a night climb",
                body: "The Maasai Mountain of God, an active volcano south of Lake Natron. It is not a week on the trail. The usual climb leaves the base at night and reaches the crater around dawn, before the ash slope is in full sun.",
              },
            ].map((mountain) => (
              <article key={mountain.title} className="overflow-hidden rounded-card border border-line bg-paper">
                <img src={mountain.image} alt="" className={`h-64 w-full object-cover sm:h-72 ${mountain.position}`} />
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{mountain.title}</h3>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-forest uppercase">{mountain.meta}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{mountain.body}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section id="explore" eyebrow="Explore Tanzania" title="Places we actually run" cream>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              [
                "Tanzania Overview",
                "/photos/place-overview.jpg",
                "Northern Tanzania is the circuit we run from Arusha: baobab woodland, the crater highlands, the short-grass plains of the Serengeti, and Kilimanjaro if the trip includes the mountain. The country is larger than that circuit. This is the ground we plan and drive ourselves.\n\nA sound itinerary follows the month. From about December to March the herds and their calves are on the southern Serengeti. From June to October the bush is drier, wildlife concentrates on rivers, and Tarangire is at its strongest. Most guests do two or three areas properly. A fourth park usually adds hours in the vehicle and takes time away from the animals.",
              ],
              [
                "Serengeti National Park",
                "/photos/place-serengeti.jpg",
                "The Serengeti is short grass, kopjes and seasonal rivers, and it holds one of the last great land migrations. Wildebeest and zebra move with the rain: the south for the calving, then west and north, then south again. Lion, cheetah and hyena follow that movement. Leopard is more often in the woodland and along the Seronera valley.\n\nThe route is set for where the animals are in your month, with enough nights that a long drive is not spent on a single afternoon. A private vehicle can stay with a sighting or leave a crowded one. Park fees, the guide and the nights are named in the quote before you travel.",
              ],
              [
                "Eastern Serengeti Nature Refuge",
                "/photos/place-eastern.jpg",
                "On the park’s eastern boundary, between the Serengeti plains and the country toward Lake Natron, this is a private stretch of bush rather than a national-park circuit. It works as a quieter first or last night. Walking with a guide, and drives after dark, are possible here in a way the national parks do not allow.\n\nThe country holds giraffe, zebra and the smaller carnivores, and it sits close enough to the park that a Serengeti day still fits the same itinerary. It is not a substitute for the migration. It is the place for guests who want a slower start, and a walk, before the game drives begin.",
              ],
              [
                "Ngorongoro Crater & Highlands",
                "/photos/place-crater.jpg",
                "Ngorongoro is a collapsed volcano. The rim is high and cool, often in cloud, and the floor holds wildlife through the year: lion, buffalo, elephant, flamingo on the soda lake, and black rhino, which are scarce elsewhere on this circuit. A proper visit is a night on the highlands and a morning on the floor, then out before the afternoon traffic builds.\n\nThe land around the crater is also Maasai grazing country, not only a game park. The road from Arusha crosses these highlands and continues toward the Serengeti, so the crater is planned as a full morning, not as a stop squeezed between two longer drives.",
              ],
              [
                "Tarangire National Park",
                "/photos/place-tarangire.jpg",
                "Tarangire is the park closest to Arusha on a northern safari: baobab woodland and the Tarangire River. In the dry months, from about June to October, elephant herds come to that water in numbers that justify the stop. The river also draws giraffe, buffalo and a serious bird list, including the saddle-billed stork.\n\nOne full day is enough to work the river and the woodland. It is the practical first or last day of the circuit. In the green season the elephants disperse, and we say so when the month is chosen, rather than promising the same sighting all year.",
              ],
            ].map(([title, image, body], index) => (
              <article
                key={title}
                id={slug(title)}
                className={`scroll-mt-28 rounded-card border border-line bg-paper p-4 sm:p-5 ${index === 0 ? "md:col-span-2" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <img src={image} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover sm:h-16 sm:w-16" />
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <div className="mt-2 grid gap-3">
                      {body.split("\n\n").map((paragraph) => (
                        <p key={paragraph.slice(0, 40)} className="text-sm leading-relaxed text-muted">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <section className="px-4 py-16" aria-labelledby="achievements-title">
          <h2 id="achievements-title" className="text-center font-display text-4xl font-medium">
            Our Achievements
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted">
            Organisations that recognise tourism companies doing strong work in Tanzania.
          </p>
          <ul className="mx-auto mt-8 grid max-w-5xl gap-3 lg:grid-cols-3">
            {AWARD_BODIES.map((item) => (
              <li key={item.name}>
                {item.name === "Tripadvisor" ? (
                  <a
                    href={TRIPADVISOR_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center gap-3 rounded-card border border-line bg-cream px-4 py-4 text-left"
                  >
                    {item.mark}
                    <span>
                      <span className="block text-sm font-semibold">{item.name}</span>
                      <span className="block text-sm text-muted">{item.detail}</span>
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAward(item)}
                    className="flex w-full items-center gap-3 rounded-card border border-line bg-cream px-4 py-4 text-left"
                  >
                    {item.mark}
                    <span>
                      <span className="block text-sm font-semibold">{item.name}</span>
                      <span className="block text-sm text-muted">{item.detail}</span>
                    </span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
        <section ref={impactRef} className="px-4 pb-16" aria-labelledby="impact-title">
          <h2 id="impact-title" className="text-center font-display text-4xl font-medium">
            Our Impact
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted">
            A trip with Kennedy Adventures stays with guides and crews based in Arusha and Moshi. The vehicle, the
            route and the planning remain here in Tanzania.
          </p>
          <div className="relative mx-auto mt-8 max-w-5xl overflow-hidden rounded-card bg-cream">
            <ul className="relative grid grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-3 lg:grid-cols-5">
              {IMPACT.map((item) => (
                <li key={item.label} className="text-center">
                  <p>
                    <CountUp value={item.value} suffix={item.suffix} start={impactOn} />
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-muted uppercase">{item.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="px-4 pb-16" aria-labelledby="reviews-title">
          <h2 id="reviews-title" className="sr-only">
            Reviews
          </h2>
          <div className="mx-auto w-full max-w-6xl">
            <div className="mb-5 flex justify-center">
              <a
                href="https://g.page/r/CUP7dzIiieJeECE/review"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center rounded-full bg-forest px-5 font-semibold text-paper"
              >
                Write a Review
              </a>
            </div>
            <ElfsightReviews />
          </div>
        </section>
        <section className="px-4 pb-20" aria-label="Safari film">
          <div className="mx-auto w-full max-w-4xl">
            {filmOn ? (
              <div className="aspect-video overflow-hidden rounded-[1.75rem] bg-ink shadow-lg">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube-nocookie.com/embed/p6Vxd3crrqI?autoplay=1&rel=0"
                  title="Kennedy Adventures Tanzania safari film"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setFilmOn(true)}
                className="group relative block w-full overflow-hidden rounded-[1.75rem] shadow-lg"
                aria-label="Play safari film"
              >
                <img src="/photos/safari-film.jpg" alt="" className="aspect-video w-full object-cover" />
                <span className="absolute inset-0 bg-ink/10" />
                <span className="absolute top-[40%] left-1/2 grid h-16 w-[5.5rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-[#FF0033] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition group-hover:scale-105">
                  <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-current" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="pointer-events-none absolute inset-x-0 bottom-[8%] text-center font-sans text-[clamp(3.25rem,12vw,8rem)] leading-none font-semibold tracking-[0.06em] text-white/90 drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                  SAFARI
                </span>
              </button>
            )}
          </div>
        </section>
      </main>

      {award ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-dialog-title"
        >
          <div className="w-full max-w-md rounded-card bg-cream p-5 shadow-xl">
            <div className="flex items-start gap-3">
              {award.mark}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 id="award-dialog-title" className="font-display text-2xl leading-tight">
                    {award.name}
                  </h3>
                  <button type="button" aria-label="Close" onClick={() => setAward(null)} className="h-11 w-11 shrink-0">
                    <X className="mx-auto" />
                  </button>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{award.story}</p>
                <div className="mt-5 flex justify-end">
                  <a
                    href={award.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center rounded-full border border-ink px-5 text-sm font-semibold"
                  >
                    Read more
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {selected ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center" role="dialog" aria-modal="true">
          <div className="max-h-screen w-full max-w-lg overflow-auto rounded-t-card bg-paper p-5 sm:rounded-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-widest text-forest uppercase">{selected.length}</p>
                <h3 className="font-display text-3xl">{selected.title}</h3>
              </div>
              <button type="button" aria-label="Close trip" onClick={() => setSelected(null)} className="h-11 w-11">
                <X className="mx-auto" />
              </button>
            </div>
            <img src={selected.image} alt="" className="mt-3 h-48 w-full rounded-card object-cover" />
            <p className="mt-3 text-muted">{selected.summary}</p>
            <p className="mt-2 text-sm font-semibold">{selected.parks.join(" · ")}</p>
            <div className="mt-3 grid gap-3">
              {selected.description.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
              {selected.days.map((day) => (
                <li key={day}>{day}</li>
              ))}
            </ol>
            <p className="mt-4 text-lg font-semibold">
              From {selected.price} <span className="text-sm font-normal text-muted">per person</span>
            </p>
            <button
              type="button"
              className="mt-4 h-11 rounded-full bg-forest px-5 font-semibold text-paper"
              onClick={() => {
                setSelected(null);
                setPanel("inquiry");
              }}
            >
              Ask for this route
            </button>
          </div>
        </div>
      ) : null}

      {panel ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center" role="dialog" aria-modal="true">
          <form
            onSubmit={onInquiry}
            className="w-full max-w-lg rounded-t-card bg-paper p-5 sm:rounded-card"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl">{panel === "chat" ? "Chat with a planner" : "Send an inquiry"}</h3>
              <button type="button" aria-label="Close" onClick={() => setPanel(null)} className="h-11 w-11">
                <X className="mx-auto" />
              </button>
            </div>
            {panel === "chat" ? (
              <p className="mt-2 rounded-card bg-cream p-3 text-sm">
                Tell us the month, how many travellers, and whether you want a safari or a climb. This note stays
                on your device until the office inbox is connected.
              </p>
            ) : null}
            <label className="mt-3 block text-sm" htmlFor="name">
              Name
            </label>
            <input id="name" name="name" required className="mt-1 w-full rounded-xl border border-line px-3 py-3" />
            <label className="mt-3 block text-sm" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-line px-3 py-3"
            />
            <label className="mt-3 block text-sm" htmlFor="phone">
              Phone or WhatsApp
            </label>
            <input id="phone" name="phone" type="tel" className="mt-1 w-full rounded-xl border border-line px-3 py-3" />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="block text-sm" htmlFor="travellers">
                Travellers
                <input id="travellers" name="travellers" type="number" min={1} className="mt-1 w-full rounded-xl border border-line px-3 py-3" />
              </label>
              <label className="block text-sm" htmlFor="month">
                When
                <input id="month" name="month" placeholder="June 2027" className="mt-1 w-full rounded-xl border border-line px-3 py-3" />
              </label>
            </div>
            <label className="mt-3 block text-sm" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="mt-1 w-full rounded-xl border border-line px-3 py-3"
              placeholder="Month, group size, and the parks or route you want"
            />
            <button type="submit" className="mt-4 h-11 w-full rounded-full bg-forest font-semibold text-paper">
              {panel === "chat" ? "Send chat note" : "Send inquiry"}
            </button>
          </form>
        </div>
      ) : null}
      {notice ? (
        <p className="fixed bottom-24 left-1/2 z-50 max-w-sm -translate-x-1/2 rounded-full bg-ink px-4 py-3 text-center text-sm text-paper">
          {notice}
        </p>
      ) : null}
    </SiteChrome>
  );
}

function Section({
  id,
  eyebrow,
  title,
  cream,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  cream?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cream ? "bg-cream px-4 py-16" : "px-4 py-16"}>
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-xs font-semibold tracking-widest text-forest uppercase">{eyebrow}</p>
        <h2 className="mt-2 font-display text-4xl font-medium">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
