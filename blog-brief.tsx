import { useEffect, useState } from "react";
import { getTourismNews, type TourismStory } from "@/lib/tourism-news";

const PLATFORMS = [
  { name: "Skift", region: "Global tourism", home: "https://skift.com" },
  { name: "The Guardian", region: "Africa travel", home: "https://www.theguardian.com/travel/africa" },
  { name: "Tourism Update", region: "Africa tourism", home: "https://www.tourismupdate.com" },
  { name: "Travel Daily News", region: "Global travel", home: "https://www.traveldailynews.com" },
];

export function BlogBrief() {
  const [stories, setStories] = useState<Record<string, TourismStory[]>>({});

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const savedNews = localStorage.getItem("kennedy-news");
    if (savedNews) {
      try {
        const parsed = JSON.parse(savedNews) as { day?: string; platforms?: { name: string; stories: TourismStory[] }[] };
        if (parsed.day === today && parsed.platforms?.length) {
          setStories(Object.fromEntries(parsed.platforms.map((platform) => [platform.name, platform.stories])));
          return;
        }
      } catch {
        localStorage.removeItem("kennedy-news");
      }
    }
    getTourismNews()
      .then((next) => {
        if (!next.length) return;
        setStories(Object.fromEntries(next.map((platform) => [platform.name, platform.stories])));
        localStorage.setItem("kennedy-news", JSON.stringify({ day: today, platforms: next }));
      })
      .catch(() => undefined);
  }, []);

  return (
    <section className="mt-14" aria-label="Tourism reports">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8a8178] uppercase">Reports and news · updated daily</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {PLATFORMS.map((platform) => (
          <article key={platform.name} className="rounded-2xl border border-[#ddd4c8] bg-white p-5">
            <a href={platform.home} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-3">
              <span>
                <span className="block font-display text-2xl text-[#2a2622]">{platform.name}</span>
                <span className="mt-1 block text-[11px] font-semibold tracking-[0.14em] text-[#8a8178] uppercase">{platform.region}</span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2a2622] text-sm text-white transition group-hover:bg-[#6d6560]">↗</span>
            </a>
            <ul className="mt-4 grid gap-3 border-t border-[#eee6dc] pt-4">
              {(stories[platform.name] ?? []).map((story) => (
                <li key={story.link}>
                  <a href={story.link} target="_blank" rel="noreferrer" className="text-sm leading-snug font-medium text-[#2a2622] hover:underline">
                    {story.title}
                  </a>
                  {story.date ? <p className="mt-1 text-[11px] text-[#8a8178]">{story.date}</p> : null}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
