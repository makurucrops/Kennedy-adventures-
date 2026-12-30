import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { TRIPADVISOR_URL } from "@/components/site/award-marks";
import { LANGS, MORE, PRIMARY, SUBNAV, copy, slug, useLang, type Lang } from "@/data/lang";

export const WHATSAPP_URL = "https://wa.me/message/KVNYCZHSD5N5K1";
export const LINKEDIN = "https://www.linkedin.com/in/kennedy-adventures-tanzania-5980b0442";
export const INSTAGRAM = "https://www.instagram.com/kennedy_adventures_tanzania";
export const YOUTUBE = "https://www.youtube.com/@kennedyadventurestanzania";
export const EMAIL = "info@kennedyadventurestanzania.com";
export const PHONE = "+255748286329";
export const PHONE_LABEL = "+255 748 286 329";

export type Inquiry = {
  name: string;
  email: string;
  phone?: string;
  travellers?: string;
  month?: string;
  message?: string;
};

export function inquiryText(entry: Inquiry) {
  return [
    "New trip request — Kennedy Adventures Tanzania",
    `Name: ${entry.name}`,
    `Email: ${entry.email}`,
    entry.phone ? `Phone: ${entry.phone}` : "",
    entry.travellers ? `Travellers: ${entry.travellers}` : "",
    entry.month ? `When: ${entry.month}` : "",
    entry.message ? `Message: ${entry.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function openInquiryWhatsApp(entry: Inquiry) {
  const url = `https://wa.me/255748286329?text=${encodeURIComponent(inquiryText(entry))}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export async function emailInquiry(entry: Inquiry) {
  const { sendInquiry } = await import("@/lib/inquiry");
  await sendInquiry({ data: entry });
}

const SHORT: Record<Lang, string> = {
  en: "ENG",
  sw: "SW",
  fr: "FR",
  de: "DE",
  nl: "NL",
  es: "ES",
};

export function SiteChrome({ children }: { children: ReactNode }) {
  const lang = useLang((state) => state.lang);
  const setLang = useLang((state) => state.setLang);
  const langOpen = useLang((state) => state.open);
  const setLangOpen = useLang((state) => state.setOpen);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const text = copy[lang];
  const current = LANGS.find((item) => item.id === lang) ?? LANGS[0];

  function close() {
    setMenuOpen(false);
    setLangOpen(false);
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
    };
    const previous = JSON.parse(localStorage.getItem("kennedy-inquiries") ?? "[]") as unknown[];
    localStorage.setItem("kennedy-inquiries", JSON.stringify([{ ...entry, at: new Date().toISOString() }, ...previous].slice(0, 20)));
    event.currentTarget.reset();
    setInquirySent(true);
    openInquiryWhatsApp(entry);
    void emailInquiry(entry);
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-2 rounded-full border border-line bg-paper/95 px-2 py-1.5 shadow-lg sm:py-2">
          <Link to="/" className="flex min-w-0 flex-1 items-center gap-2 pr-1 lg:flex-none">
            <img src="/logo.png" alt="" className="h-8 w-8 shrink-0 object-contain sm:h-11 sm:w-11" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-sm font-semibold tracking-normal uppercase sm:text-lg sm:tracking-wide">
                Kennedy
              </span>
              <span className="block truncate text-[9px] font-semibold tracking-wide text-forest uppercase sm:text-xs sm:tracking-widest">
                Adventures Tanzania
              </span>
            </span>
          </Link>
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {PRIMARY.map(([key, href]) => {
              const items = SUBNAV[key];
              const alignRight = key === "about" || key === "contacts" || key === "blog";
              return (
                <div key={key} className="group relative">
                  <a href={href} className="block rounded-full px-2.5 py-2 text-sm font-medium whitespace-nowrap">
                    {text.nav[key]}
                  </a>
                  {items ? (
                    <div
                      className={`pointer-events-none invisible absolute top-full z-50 pt-3 opacity-0 transition group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 ${alignRight ? "right-0" : "left-0"}`}
                    >
                      <ul className="w-72 rounded-2xl border border-line bg-paper p-2 shadow-lg">
                        {items.map((label) => (
                          <li key={text.sub[label] ?? label}>
                            <a
                              href={`${href.split("#")[0]}#${slug(label)}`}
                              className="block rounded-xl px-3 py-2 text-sm leading-snug font-medium hover:bg-cream"
                            >
                              {text.sub[label] ?? label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
          <div className="relative flex shrink-0 items-center gap-1.5 lg:ml-2">
            <button
              type="button"
              aria-expanded={langOpen}
              aria-label="Language"
              onClick={() => setLangOpen(!langOpen)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line px-2 text-xs font-semibold tracking-wide sm:h-11 sm:px-3 sm:text-sm"
            >
              <Flag code={current.id} />
              <span className="lg:hidden">{SHORT[current.id]}</span>
              <span className="hidden lg:inline">{current.label}</span>
            </button>
            {langOpen ? (
              <ul className="absolute top-12 right-0 z-50 w-52 rounded-2xl border border-line bg-paper p-1 shadow-lg">
                {LANGS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setLang(item.id)}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium"
                    >
                      <Flag code={item.id} />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setInquirySent(false);
                setInquiryOpen(true);
              }}
              className="hidden h-11 items-center rounded-full bg-forest px-4 text-sm font-semibold text-paper sm:inline-flex"
            >
              {text.travel}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper sm:h-11 sm:w-11"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="mx-auto mt-2 w-full max-w-sm rounded-3xl border border-line bg-paper p-2 shadow-lg">
            <div className="lg:hidden">
              {PRIMARY.map(([key, href]) => (
                <a key={key} href={href} onClick={close} className="block rounded-2xl px-4 py-3 text-sm font-medium">
                  {text.nav[key]}
                </a>
              ))}
            </div>
            {MORE.map(([key, href]) => (
              <div key={key}>
                <a href={href} onClick={close} className="block rounded-2xl px-4 py-3 text-sm font-medium">
                  {text.nav[key]}
                </a>
                {SUBNAV[key]?.map((label) => (
                  <a
                    key={text.sub[label] ?? label}
                    href={`${href.split("#")[0]}#${slug(label)}`}
                    onClick={close}
                    className="block rounded-2xl px-8 py-2 text-sm text-muted"
                  >
                    {text.sub[label] ?? label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        ) : null}
      </header>
      {children}
      {inquiryOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
          <form onSubmit={onInquiry} className="max-h-[92vh] w-full max-w-xl overflow-auto rounded-t-[1.75rem] bg-paper p-6 shadow-2xl sm:rounded-[1.75rem]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-forest uppercase">Plan your trip</p>
                <h3 id="inquiry-title" className="mt-1 font-display text-3xl leading-none">Send an inquiry</h3>
                <p className="mt-2 text-sm text-muted">Name, contact, when you travel and how many people. We reply with a route and a starting price.</p>
              </div>
              <button type="button" aria-label="Close" onClick={() => setInquiryOpen(false)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line">
                <X size={18} />
              </button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label className="block text-sm">
                Full name
                <input name="name" required autoComplete="name" className="mt-1 w-full rounded-2xl border border-line bg-cream/60 px-3 py-3 outline-none focus:border-forest" />
              </label>
              <label className="block text-sm">
                Email
                <input name="email" type="email" required autoComplete="email" className="mt-1 w-full rounded-2xl border border-line bg-cream/60 px-3 py-3 outline-none focus:border-forest" />
              </label>
              <label className="block text-sm">
                Phone or WhatsApp
                <input name="phone" type="tel" required autoComplete="tel" placeholder="+255 …" className="mt-1 w-full rounded-2xl border border-line bg-cream/60 px-3 py-3 outline-none focus:border-forest" />
              </label>
              <label className="block text-sm">
                Travellers
                <input name="travellers" type="number" min={1} required placeholder="2" className="mt-1 w-full rounded-2xl border border-line bg-cream/60 px-3 py-3 outline-none focus:border-forest" />
              </label>
            </div>
            <label className="mt-3 block text-sm">
              When do you want to travel?
              <input name="month" required placeholder="Month and year, for example June 2027" className="mt-1 w-full rounded-2xl border border-line bg-cream/60 px-3 py-3 outline-none focus:border-forest" />
            </label>
            <button type="submit" className="mt-5 h-12 w-full rounded-full bg-forest text-sm font-semibold tracking-wide text-paper">
              Send inquiry
            </button>
            {inquirySent ? <p className="mt-3 text-center text-sm text-forest">Sent. WhatsApp is open with your details, and a copy is on its way to our email.</p> : null}
          </form>
        </div>
      ) : null}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed right-4 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-paper shadow-[0_10px_28px_rgba(18,140,70,0.45)] transition duration-200 hover:-translate-y-0.5"
      >
        <WhatsAppIcon />
      </a>
      <footer className="bg-ink px-4 pt-12 pb-6 text-cream">
        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-gold">Kennedy</p>
            <p className="text-xs tracking-widest uppercase">Adventures Tanzania</p>
            <p className="mt-4 max-w-xs text-sm text-cream/80">Private safaris, Kilimanjaro climbs and day trips from Arusha.</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="text-xs font-semibold tracking-widest text-gold uppercase">Useful links</p>
            <a href="/#find-your-safari">{text.nav.safari}</a>
            <a href="/#hiking">{text.nav.hiking}</a>
            <a href="/how">{text.nav.how}</a>
            <a href="/about">{text.nav.about}</a>
            <a href="/contacts">{text.nav.contacts}</a>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="text-xs font-semibold tracking-widest text-gold uppercase">More</p>
            <a href="/pricing">{text.nav.pricing}</a>
            <a href="/gallery">{text.nav.gallery}</a>
            <a href="/blog">{text.nav.blog}</a>
            <a href="/faq">{text.nav.faq}</a>
            <a href="/itineraries">{text.nav.itineraries}</a>
            <a href="/travel-with-purpose">{text.nav.purpose}</a>
            <a href="/camps-lodges">{text.nav.camps}</a>
          </div>
        </div>
        <div className="mx-auto mt-10 w-full max-w-6xl border-t border-cream/15 pt-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <a href="https://www.worldtravelawards.com" target="_blank" rel="noreferrer" aria-label="World Travel Awards">
              <img
                src="/awards/world-travel-awards.png"
                alt="World Travel Awards: Tanzania's Leading Tour Operator, 2024, 2025 and 2026"
                className="h-36 w-auto sm:h-44"
              />
            </a>
            <ul className="flex flex-wrap items-end justify-end gap-3">
              {CHOICE_YEARS.map((year) => (
                <li key={year}>
                  <a href={TRIPADVISOR_URL} target="_blank" rel="noreferrer" aria-label={`${year} Travellers' Choice on Tripadvisor`}>
                    <ChoiceBadge year={year} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Social media" className="mt-5 flex items-center gap-2.5">
            <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
              </svg>
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.4" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="/contacts#follow-us-on-social-media" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M14.2 8.2V6.7c0-.7.4-.9 1.1-.9H17V3h-2.2C12 3 11 4.4 11 6.6v1.6H9v2.7h2V21h3.2v-9.9h2.2l.4-2.9h-2.6z" />
              </svg>
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M5.7 3.3a2.1 2.1 0 1 0 .1 4.2 2.1 2.1 0 0 0-.1-4.2zM4 9h3.4v12H4zm5.6 0H13v1.6h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.3V21H17v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.6z" />
              </svg>
            </a>
          </nav>
          <p className="mt-4 text-xs text-cream/70">© 2026 Kennedy Adventures Tanzania. All rights reserved.</p>
          <a href={`mailto:${EMAIL}`} className="mt-2 inline-block text-sm text-cream/85">
            {EMAIL}
          </a>
          <a href={`tel:${PHONE}`} className="mt-1 block text-sm text-cream/85">
            {PHONE_LABEL}
          </a>
        </div>
      </footer>
    </div>
  );
}

const CHOICE_YEARS = ["2021", "2022", "2023", "2024", "2025", "2026"];

function ChoiceBadge({ year }: { year: string }) {
  return (
    <svg viewBox="0 0 86 118" className="h-28 w-20 text-paper" aria-hidden>
      <text x="43" y="14" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700" fontFamily="Arial, sans-serif">
        {year}
      </text>
      <text x="43" y="30" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="800" fontFamily="Arial, sans-serif">
        Travellers'
      </text>
      <text x="43" y="46" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="800" fontFamily="Arial, sans-serif">
        Choice
      </text>
      <circle cx="43" cy="70" r="14" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="37" cy="70" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="49" cy="70" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="37" cy="70" r="1.3" fill="currentColor" />
      <circle cx="49" cy="70" r="1.3" fill="currentColor" />
      <path d="M33 66c2-3 6-3 8 0M45 66c2-3 6-3 8 0" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M18 74c2-8 6-14 10-16M16 80c3-6 8-12 13-14M15 86c4-5 9-9 14-10M22 92c3-3 7-6 11-7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M68 74c-2-8-6-14-10-16M70 80c-3-6-8-12-13-14M71 86c-4-5-9-9-14-10M64 92c-3-3-7-6-11-7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="43" y="112" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="800" fontFamily="Arial, sans-serif">
        Tripadvisor
      </text>
    </svg>
  );
}

function Flag({ code }: { code: Lang }) {
  if (code === "sw") {
    return (
      <svg viewBox="0 0 30 20" className="h-4 w-6 rounded-sm" aria-hidden>
        <rect width="30" height="20" fill="#1eb53a" />
        <polygon points="0,20 30,6 30,20" fill="#00a3dd" />
        <polygon points="0,20 30,0 30,4 6,20" fill="#fcd116" />
        <polygon points="0,16 24,0 30,0 0,20" fill="#fcd116" />
        <polygon points="0,18 27,0 30,0 30,2 3,20 0,20" fill="#000000" />
      </svg>
    );
  }
  if (code === "fr") {
    return (
      <svg viewBox="0 0 20 14" className="h-4 w-6 rounded-sm" aria-hidden>
        <rect width="7" height="14" fill="#0055a4" />
        <rect x="7" width="6" height="14" fill="#ffffff" />
        <rect x="13" width="7" height="14" fill="#ef4135" />
      </svg>
    );
  }
  if (code === "de") {
    return (
      <svg viewBox="0 0 20 14" className="h-4 w-6 rounded-sm" aria-hidden>
        <rect width="20" height="5" fill="#000000" />
        <rect y="5" width="20" height="4" fill="#dd0000" />
        <rect y="9" width="20" height="5" fill="#ffce00" />
      </svg>
    );
  }
  if (code === "nl") {
    return (
      <svg viewBox="0 0 20 14" className="h-4 w-6 rounded-sm" aria-hidden>
        <rect width="20" height="5" fill="#ae1c28" />
        <rect y="5" width="20" height="4" fill="#ffffff" />
        <rect y="9" width="20" height="5" fill="#21468b" />
      </svg>
    );
  }
  if (code === "es") {
    return (
      <svg viewBox="0 0 20 14" className="h-4 w-6 rounded-sm" aria-hidden>
        <rect width="20" height="14" fill="#c60b1e" />
        <rect y="3.5" width="20" height="7" fill="#ffc400" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 14" className="h-4 w-6 rounded-sm" aria-hidden>
      <rect width="20" height="14" fill="#012169" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#ffffff" strokeWidth="3" />
      <path d="M0 0 L20 14 M20 0 L0 14" stroke="#c8102e" strokeWidth="1.4" />
      <path d="M10 0 V14 M0 7 H20" stroke="#ffffff" strokeWidth="5" />
      <path d="M10 0 V14 M0 7 H20" stroke="#c8102e" strokeWidth="2.4" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.1c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.63.48.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.16-.3.37-.42.49-.14.14-.28.29-.12.56.16.27.7 1.16 1.5 1.88 1.04.92 1.91 1.21 2.18 1.35.27.14.43.12.59-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.54.73 1.8.86.27.14.44.2.51.31.06.11.06.65-.18 1.33z"
      />
    </svg>
  );
}
