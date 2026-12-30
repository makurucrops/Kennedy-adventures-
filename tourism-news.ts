import { createServerFn } from "@tanstack/react-start";

export type TourismStory = { title: string; link: string; date: string };
export type TourismPlatform = { name: string; region: string; home: string; stories: TourismStory[] };

const FEEDS: { name: string; region: string; home: string; url: string }[] = [
  { name: "Skift", region: "Global tourism", home: "https://skift.com", url: "https://skift.com/feed/" },
  { name: "The Guardian", region: "Africa travel", home: "https://www.theguardian.com/travel/africa", url: "https://www.theguardian.com/travel/africa/rss" },
  { name: "Tourism Update", region: "Africa tourism", home: "https://www.tourismupdate.com", url: "https://www.tourismupdate.co.za/rss.xml" },
  { name: "Travel Daily News", region: "Global travel", home: "https://www.traveldailynews.com", url: "https://www.traveldailynews.com/feed/" },
];

let cache: { day: string; platforms: TourismPlatform[] } | null = null;

function pick(xml: string, tag: string) {
  const cdata = xml.match(new RegExp(`<${tag}[^>]*>\\s*<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>`, "i"));
  if (cdata) return cdata[1].trim();
  const plain = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return plain ? plain[1].replace(/<[^>]+>/g, "").trim() : "";
}

function decode(value: string) {
  return value
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/"/g, '"')
    .replace(/&#39;|'/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

function storiesFrom(xml: string): TourismStory[] {
  return xml
    .split(/<item[\s>]/)
    .slice(1, 4)
    .map((chunk) => {
      const title = decode(pick(chunk, "title"));
      const link = decode(pick(chunk, "link") || pick(chunk, "guid"));
      const raw = decode(pick(chunk, "pubDate"));
      const parsed = Date.parse(raw);
      const date = Number.isNaN(parsed)
        ? ""
        : new Date(parsed).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
      return { title, link, date };
    })
    .filter((story) => story.title && story.link.startsWith("http"))
    .slice(0, 2);
}

async function loadPlatforms(): Promise<TourismPlatform[]> {
  const day = new Date().toISOString().slice(0, 10);
  if (cache?.day === day) return cache.platforms;
  const platforms = await Promise.all(
    FEEDS.map(async (feed) => {
      try {
        const response = await fetch(feed.url, {
          headers: { "User-Agent": "KennedyAdventures/1.0", Accept: "application/rss+xml, application/xml, text/xml" },
          signal: AbortSignal.timeout(12000),
        });
        if (!response.ok) return { name: feed.name, region: feed.region, home: feed.home, stories: [] };
        return { name: feed.name, region: feed.region, home: feed.home, stories: storiesFrom(await response.text()) };
      } catch {
        return { name: feed.name, region: feed.region, home: feed.home, stories: [] };
      }
    }),
  );
  const ready = platforms.filter((platform) => platform.stories.length > 0);
  if (ready.length > 0) cache = { day, platforms: ready };
  return ready;
}

export const getTourismNews = createServerFn({ method: "POST" }).handler(async () => loadPlatforms());
