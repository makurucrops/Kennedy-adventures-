import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Building2, ChevronDown, Map, Moon, Star, Users } from "lucide-react";
import { SiteChrome, WHATSAPP_URL, INSTAGRAM, LINKEDIN, YOUTUBE, EMAIL, PHONE, PHONE_LABEL, emailInquiry, openInquiryWhatsApp } from "@/components/site/chrome";
import { copy, slug, useLang } from "@/data/lang";
import { trips } from "@/data/trips";
import { BlogBrief } from "@/components/site/blog-brief";
import { ElfsightReviews } from "@/components/site/elfsight";

function useOpenFromHash(headings: string[], setOpen: (value: string | null) => void) {
  const key = headings.join("\n");
  useEffect(() => {
    const list = key.split("\n").filter(Boolean);
    function sync() {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      const match = list.find((heading) => slug(heading) === id);
      if (!match) return;
      setOpen(match);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" }));
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [key, setOpen]);
}

function Explanation({ text }: { text: string }) {
  return (
    <div className="grid gap-3">
      {text.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="text-sm leading-relaxed text-muted">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <SiteChrome>
      <main className="mx-auto w-full max-w-6xl px-4 pt-28 pb-16">
        <h1 className="font-display text-4xl font-medium">{title}</h1>
        <div className="mt-6">{children}</div>
      </main>
    </SiteChrome>
  );
}

export function DayTripsPage() {
  const title = copy[useLang((state) => state.lang)].nav.days;
  const [open, setOpen] = useState<string | null>(null);
  const trips = [
    [
      "Hiking On Kilimanjaro Slopes",
      "This is a day on the cultivated belt and the lower forest, not an attempt on the summit. You leave Moshi in the morning, walk a path used by coffee farmers, and reach a viewpoint or a waterfall on the mountain’s lower slopes. The forest is montane. Colobus are possible, and Kilimanjaro is above you when the cloud lifts.\n\nA local guide sets the pace, which suits guests who are not climbing, including a rest day before or after a trek. You are back in Moshi the same evening. Climbing permits, porters and altitude camps are not part of this day. The summit is a separate Machame, Lemosho or Meru itinerary.",
    ],
    [
      "One-day Safari",
      "A one-day safari is a single park, out and back from Arusha, for guests who do not have a week. Arusha National Park is the usual choice: the Momela lakes, montane forest, colobus and blue monkeys, and a short walk with an armed ranger, which the larger parks generally do not allow. You can be on the lakes before midday and back in town for dinner.\n\nTarangire is possible only if the vehicle leaves before dawn. The drive is longer, and the reason to go is elephants and baobabs. Lake Manyara is a long day to the escarpment, worth it when the group has one day and wants the rift. We will say which of the three fits the hours you actually have.",
    ],
    [
      "Excursions in Moshi",
      "Moshi is the town at the foot of Kilimanjaro and the base for most climbs. A day here is for the hours before a trek, the recovery day after one, or a visit that never goes above the farms. The usual plan is a coffee farm, from cherry to cup, and a walk through the villages on the lower slopes, with the mountain behind you when it is clear.\n\nThe town itself is small. The market and the roads on the edge of town are enough for a half day. We do not add a long transfer just to call it a tour of Moshi. If the mountain is in cloud, the farm and the village path still stand on their own.",
    ],
    [
      "Excursions in Arusha",
      "Arusha is where northern safaris begin. An arrival afternoon, or the morning before a flight, can be used properly instead of spent in a hotel. Arusha National Park is the full-day choice. A shorter plan is a coffee visit and the central market, where cloth, fruit and the working life of the town are in one place.\n\nWe also use the day as a briefing. The guide for the safari can meet you, the vehicle can be seen, and the route can still be adjusted before the first park fee is paid. That meeting is more useful than a rushed city tour on the way to the airport.",
    ],
    [
      "Kilimanjaro Helicopter Tour",
      "This is a scenic flight around Kilimanjaro for guests who want the forest belt, the ridges and, when the weather allows, the glaciers, without a climbing permit. You leave from a local airfield. Cloud on the peak decides whether the highest ground is visible. The flight is short by design. It is not a landing on the summit, and it does not replace a trek.\n\nWe book it on its own, separate from Machame or Lemosho. The quote states the duration and what happens if the mountain is closed by weather that morning. If you are already climbing, the flight sits before or after the trek, while you are in Moshi or Arusha, not on a summit day.",
    ],
  ];
  useOpenFromHash(
    trips.map(([heading]) => heading),
    setOpen,
  );
  return (
    <Frame title={title}>
      <p className="max-w-2xl text-muted">Choose a day trip. The details open inside the one you pick.</p>
      <ul className="mt-6 grid max-w-3xl gap-3">
        {trips.map(([heading, body]) => {
          const on = open === heading;
          return (
            <li id={slug(heading)} key={heading} className={`scroll-mt-28 rounded-card border ${on ? "border-ink bg-cream" : "border-line bg-paper"}`}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : heading)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-lg font-semibold">{heading}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${on ? "rotate-180" : ""}`} />
              </button>
              {on ? (
                <div className="px-5 pb-5">
                  <Explanation text={body} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

export function PricingPage() {
  const title = copy[useLang((state) => state.lang)].nav.pricing;
  return (
    <SiteChrome>
      <main className="bg-[#f3efe6] pt-24 pb-20">
        <div className="mx-auto w-full max-w-6xl px-4">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#9a6b2f] uppercase">Starting rates, per person</p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-tight font-medium text-[#1c2b24] sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3c4a40]">
            Each figure is where that route begins. The parks are named with it. Season and the room still change the quote we send before you pay.
          </p>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {trips.map((trip) => (
              <li
                id={trip.id}
                key={trip.id}
                className="scroll-mt-28 rounded-[1.6rem] bg-[#fffdf8] p-5 shadow-[0_12px_32px_rgba(28,43,36,0.06)] sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#1c2b24]/70 uppercase">{trip.length}</p>
                  <p className="shrink-0 text-right font-display text-2xl leading-none text-[#9a6b2f]">{trip.price}</p>
                </div>
                <h2 className="mt-2 font-display text-3xl leading-tight font-medium text-[#1c2b24]">{trip.title}</h2>
                <p className="mt-3 text-sm font-semibold text-[#3d5c49]">{trip.parks.join(" · ")}</p>
                <div className="mt-4">
                  <Explanation text={trip.description} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteChrome>
  );
}

export function HowPage() {
  const title = copy[useLang((state) => state.lang)].nav.how;
  const steps = [
    {
      n: "01",
      icon: Building2,
      heading: "The office in Arusha",
      body: "Kennedy Adventures works from Arusha. A planner here writes the route, the nights and the price before anyone travels. You are not passed to another company at the airport. The same office that answers you is the one that books the parks, the vehicle and the room.",
    },
    {
      n: "02",
      icon: Map,
      heading: "A route that can be enjoyed",
      body: "A day that is only driving is not a good day. We keep the parks to what the month can hold, and we leave a morning that is not a transfer. The quote names the fees, the guide and the lodging, so the trip you enjoy is the trip you agreed to, not a cheaper version on arrival.",
    },
    {
      n: "03",
      icon: Users,
      heading: "The team that stays with you",
      body: "Your guide and driver are from here, and they stay for the whole safari. They choose the hour to leave, the sighting to wait for, and the moment to move on. On Kilimanjaro the climbing crew walks with you from the gate to the summit and back. You are not handed to a new person each morning.",
    },
    {
      n: "04",
      icon: Moon,
      heading: "Care after the game drive",
      body: "Enjoying the service is also the evening. The team keeps the meal, the wash and the briefing for the next day simple and on time. If a child is tired, a drive is shortened. If a room is not what the quote described, you tell the guide that night and the office corrects it, rather than hearing about it after you have flown home.",
    },
  ];
  return (
    <SiteChrome>
      <main className="bg-[#f3efe6] pt-24 pb-20">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.28em] text-[#9a6b2f] uppercase">The company and the crew</p>
            <h1 className="mt-3 font-display text-5xl leading-tight font-medium text-[#1c2b24] sm:text-6xl">{title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-[#3c4a40]">
              The company plans the trip in Arusha. The team on the road is there to make the days easy to enjoy.
            </p>
          </div>
          <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <span className="pointer-events-none absolute top-5 right-[10%] left-[10%] hidden border-t border-dashed border-[#9a6b2f]/70 lg:block" />
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.n} className="relative text-center">
                  <span className="relative z-10 mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#1c2b24] font-display text-sm text-[#e2b15a]">
                    {step.n}
                  </span>
                  <div className="mt-4 rounded-[1.4rem] bg-[#fffdf8] px-4 py-6 shadow-[0_12px_32px_rgba(28,43,36,0.06)]">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#1c2b24] text-[#e2b15a]">
                      <Icon size={26} strokeWidth={1.6} />
                    </span>
                    <h2 className="mt-4 font-display text-2xl leading-tight font-medium text-[#1c2b24]">{step.heading}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#3c4a40]">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </main>
    </SiteChrome>
  );
}

export function GalleryPage() {
  const title = copy[useLang((state) => state.lang)].nav.gallery;
  const groups = [
    {
      title: "The herds",
      text: "A northern safari is paced by the animals, not by the number of gates in a day. Wildebeest on the move, zebra on the open grass and buffalo crossing the track are the ordinary work of the Serengeti and the crater. The vehicle stays with them for as long as the sighting is worth, then leaves before the next car has filled the view.",
      photos: ["/photos/blog/b40.jpg", "/photos/blog/b41.jpg", "/photos/blog/b51.jpg"],
    },
    {
      title: "Lion and cheetah",
      text: "Cats are the reason a vehicle is private. A pride in the morning grass, a cheetah on the plain and a lioness low in cover are not a checklist to be ticked between two parks. The guide waits, reads the light, and moves on when the moment has passed. That is the difference between a sighting and a photograph taken from a queue.",
      photos: ["/photos/blog-cheetah-chase.jpg", "/photos/blog-lion-buffalo.jpg", "/photos/blog/b56.jpg"],
    },
    {
      title: "Elephant, giraffe and the river",
      text: "Tarangire and the rivers of the north hold the animals that need water and shade. Elephants under the acacias, giraffe in the woodland and hippo packed into a pool are best seen in the first hours, before the day is spent on the road. The stop is planned around that water, not added as an hour between two longer drives.",
      photos: ["/photos/blog/b42.jpg", "/photos/blog/b44.jpg", "/photos/blog-lioness-cubs.jpg"],
    },
    {
      title: "The private day",
      text: "The safari is a Land Cruiser and the people who stay with it. Guests watch and photograph from the open roof. The same guide and driver are there from the first park to the last, and they decide the hour you leave camp. You are not paired with another group to fill the seats, and you are not handed to a different company at the gate.",
      photos: ["/photos/blog-first-safari.jpg", "/photos/blog/b47.jpg", "/photos/blog/b57.jpg"],
    },
    {
      title: "Camp, and the birds",
      text: "The afternoon drive ends at camp. The fire is the close of the day, not a performance. In the same woodland a lilac-breasted roller and the starlings of Tarangire are part of a slower morning, if the guide has been told the trip is for birds as well as for lion. The light on an acacia is often the last thing worth stopping for.",
      photos: ["/photos/blog-eagle.jpg", "/photos/blog-kili-climb.jpg", "/photos/blog-waterfall.jpg"],
    },
    {
      title: "The coast after the bush",
      text: "Zanzibar is added when you ask for it, after the parks, not instead of them. A dhow, the boats along the east coast and the reef at the right tide are a few unhurried days. The island nights are written apart from the park fees, so a change to one does not hide the cost of the other.",
      photos: ["/photos/blog/b49.jpg", "/photos/blog/b52.jpg", "/photos/blog/b53.jpg"],
    },
    {
      title: "Arusha and Stone Town",
      text: "The trip begins in Arusha, where the route is written, and it can end on foot in Stone Town. The town is the fort, the carved doors and the morning market, not a list of courtyards between a flight and a beach. Half a day, used properly, is enough. A serious walk does not skip the history of the coast for a photograph of a door.",
      photos: ["/photos/blog-stone-town.jpg", "/photos/blog-bush-breakfast.jpg", "/photos/blog-entering-tanzania.jpg"],
    },
  ];
  return (
    <Frame title={title}>
      <p className="max-w-2xl text-muted">Seven sets from the parks, the camp and the coast. Each set is three photographs and the note that belongs with them.</p>
      <div className="mt-10 grid gap-14">
        {groups.map((group) => (
          <section key={group.title}>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {group.photos.map((src) => (
                <img key={src} src={src} alt="" className={`aspect-[3/4] w-full object-cover sm:aspect-[4/3] ${src.includes("entering-tanzania") ? "sm:object-[center_58%]" : ""} ${src.includes("blog-eagle") ? "object-top" : ""} ${src.includes("blog-lioness-cubs") ? "object-[center_18%]" : ""} ${src.includes("blog-cheetah-chase") ? "object-[center_35%]" : ""} ${src.includes("blog-lion-buffalo") ? "object-[center_32%]" : ""}`} />
              ))}
            </div>
            <h2 className="mt-4 font-display text-3xl font-medium">{group.title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{group.text}</p>
          </section>
        ))}
      </div>
    </Frame>
  );
}

export function BlogPage() {
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const posts = [
    {
      title: "The Ultimate 7-Day Tanzania Northern Circuit Safari Itinerary",
      kicker: "Itinerary",
      category: "Planning Your Trip",
      date: "12 March 2026",
      deck: "Seven days from Arusha is enough for Tarangire, the crater and the Serengeti, if no park is reduced to a fuel stop.",
      image: "/photos/place-serengeti.jpg",
      body: "Seven days is the practical length for a first northern circuit. It is not a tour of every park in the country. Day one is the road from Arusha into Tarangire: the baobabs, the river, and the elephant herds that use it in the dry months. Sleep near the park. A same-day return to town wastes the afternoon you came for.\n\nDays two and three belong to Ngorongoro. A night on the highlands puts you on the crater floor at first light, before the later traffic. The morning is for lion, buffalo and, with patience, black rhino. The soda lake and the forest on the wall are part of the same day, not a second park squeezed in after lunch.\n\nDays four to six are the Serengeti. Two nights are the minimum. One afternoon after a long drive is not a Serengeti. Where you sleep follows the month. From about December to March the short-grass plains in the south hold the calving. Later in the dry season the herds and the cats work the central woodlands, and in the crossing months the north and the Mara River are the point of the trip.\n\nDay seven is the road back to Arusha, or a flight from a Serengeti airstrip if you would rather not spend the last day in the vehicle. That flight is quoted on its own. It is not hidden inside a single price.\n\nThe week is private. The vehicle and the guide stay with your group. Park fees, the vehicle, the guide, the meals and the nights are named before you pay. If the herds are in the far north and seven days cannot reach them without rushing the crater, we say so and change the route rather than sell a timetable the animals will not keep.",
    },
    {
      title: "Zanzibar Beach & Spice Tour: A Complete 5-Day Vacation Guide",
      kicker: "The coast",
      category: "Destinations",
      date: "28 March 2026",
      deck: "Five days on the island work after a safari: Stone Town, a spice farm, then the east coast without rushing the reef.",
      image: "/photos/adventure-zanzibar.jpg",
      body: "Five days on Zanzibar is a finish to a safari, not a replacement for one. The bush days come first. You fly once the parks are done, so the beach is not an interruption in the middle of a game drive.\n\nDay one is Stone Town. The seafront, the old fort and the carved doors are enough for an afternoon on foot. The alleys are short and easy to lose. A guide is worth it between the fort and the houses. Darajani market is better in the morning, for spices, fish and kanga cloth. If you arrive late, leave the market for the next day and walk toward Forodhani as the food stalls open.\n\nDay two is the spice farm inland: clove, vanilla, nutmeg and the crops that built the island’s trade. It is a half day. It should not consume the beach. By afternoon you are on the east coast, where the tide, not a timetable, decides whether the reef can be walked.\n\nDays three and four stay on that coast. Mornings are quieter. A dhow or a snorkel is optional, and the quote says so. A trip that fills both days with excursions has misunderstood why you came to the island. Day five is the flight to Dar es Salaam, or a last night in Stone Town if the connection is late.\n\nWe add Zanzibar only when you ask for it. The safari remains the trip the office is organised to run. The quote keeps the island nights apart from the park fees, so a change to one does not hide the cost of the other.",
    },
    {
      title: "How to Plan Your First African Safari: Step-by-Step",
      kicker: "Planning",
      category: "Planning Your Trip",
      date: "9 April 2026",
      deck: "Begin with the month and the number of parks you can see properly. The rest of the trip follows from those two decisions.",
      image: "/photos/blog-first-safari.jpg",
      position: "object-[center_38%]",
      body: "Start with the month, not with a list of parks. From about December to March the southern Serengeti holds the calving, and the grass is green. From June to October the bush is drier, animals gather on water, and Tarangire earns a full day. April and May are quieter and wetter. Some camps close. A good plan names what your month actually looks like, including the roads.\n\nThen decide how many parks you can visit without rushing. Two, seen properly, is a better first safari than four crossed in a hurry. Tarangire and the crater can fill a short trip. Adding the Serengeti needs nights there, not a drive-through. A fourth stop is only useful when it does not turn the day into a transfer.\n\nAsk for a private vehicle and a guide who stays with the group. You should not be paired with strangers to fill seats, and you should not be handed to a different company at the park gate. The person who writes the route in Arusha is the office you can still reach after you land.\n\nRead the quote line by line. Park fees, the conservation and crater fees, the vehicle, the guide, the meals and the nights in Arusha before and after should be named. If a line says optional, ask what the day looks like when you decline it. A balloon, a walk in a private reserve, or a beach is a choice, not a requirement of a first safari.\n\nPack for dust and for cool evenings on the crater rim, not for a resort. Binoculars matter more than a second pair of shoes. Tell us who is travelling, including children, and the month you can actually fly. The itinerary is written from that, not from a brochure that is the same in every season.",
    },
    {
      title: "A Guide to Birdwatching in Lake Manyara & Tarangire",
      kicker: "Field notes",
      category: "Wildlife",
      date: "2 May 2026",
      deck: "Two parks reward a slow morning: Manyara’s forest and lake, then the river and woodland of Tarangire.",
      image: "/photos/hero-bird.jpg",
      body: "Lake Manyara and Tarangire are the practical bird days on a northern safari. They repay a slower morning more than a long checklist driven at speed. Tell the guide you are there for birds as well as game. The stops change.\n\nManyara’s groundwater forest is the first surprise. Silvery-cheeked hornbills move in the canopy, and the path under the trees is a different habitat from the open plains people expect of a safari. The lake, when the water is high enough, can carry flamingos, pelicans and a scatter of waders. When the lake is low, say so before the day is sold as a flamingo morning. The escarpment above the park is a long day from Arusha, so Manyara fits a first or last stop, not an hour inserted between two other parks.\n\nTarangire is more open, and the birds share the river with the elephants. Ashy starlings are common in the woodland. Saddle-billed storks, herons and kingfishers work the pools. A morning along the river, then an unhurried hour at one waterhole, shows more than a loop that tries to see the whole park before lunch. The baobabs are part of that landscape. They are not a detour.\n\nBinoculars are worth carrying from Arusha. A scope is useful at the lake and unnecessary in the forest. The best light is early. A day that starts after a long breakfast in town has already missed the hour the birds are most active. We plan these two parks as proper days, with the picnic timed around the birding, not the other way around.",
    },
    {
      title: "Exploring Stone Town: History, Markets, and Hidden Gems",
      kicker: "Stone Town",
      category: "Destinations",
      date: "18 May 2026",
      deck: "A half day on foot is enough: the seafront, the carved doors, the morning market, and the history the alleys still hold.",
      image: "/photos/blog-stone-town.jpg",
      position: "object-[center_40%]",
      body: "Stone Town is best on foot, and a half day is enough if it is used well. The House of Wonders and the old fort sit on the seafront. The carved doors are the real streetscape. Each one marks a house, not a ticketed sight. A guide is worth having in the alleys. Without one, stay on the wider streets between the fort and the market, where you can still find the water.\n\nDarajani market is the working part of town. It is best in the morning, for spices, fish and kanga cloth. Go then, before the heat, and before you have already walked the doors. Late afternoon, walk toward Forodhani as the food stalls set up along the sea. That hour is the town at its most public. It is also the easiest way to end the day without another transfer.\n\nThe history here includes the slave trade and the Omani houses that grew from that coast. A serious visit does not skip the memorial and the story of the trade for a courtyard and a photograph of a door. One afternoon, done slowly, is better than a list of interiors ticked off between a ferry and a beach transfer.\n\nIf the safari ends with a flight to the island, give Stone Town its own night or a proper afternoon. A dash from the airport to a spice farm and then straight to the beach leaves the town as a traffic jam. We write it as its own piece of the journey, with the beach days after it, not instead of it.",
    },
  ];
  useOpenFromHash(
    posts.map((post) => post.title),
    setOpen,
  );
  const story = posts.find((post) => post.title === open) ?? null;
  const filters = ["All", "Planning Your Trip", "Destinations", "Wildlife"];
  const visible = filter === "All" ? posts : posts.filter((post) => post.category === filter);

  return (
    <SiteChrome>
      <main className="bg-[#f6f3ee] text-[#2a2622]">
        {story ? (
          <article id={slug(story.title)} className="mx-auto max-w-3xl scroll-mt-28 px-4 pt-32 pb-20">
            <button type="button" onClick={() => setOpen(null)} className="text-xs tracking-wide text-[#6d6560]">
              Home <span className="px-1">›</span> Blog
            </button>
            <p className="mt-8 text-[11px] tracking-[0.14em] text-[#8a8178] uppercase">
              {story.category} <span className="px-1">|</span> {story.date}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-medium sm:text-5xl">{story.title}</h1>
            <p className="mt-4 text-lg leading-snug text-[#5c564f]">{story.deck}</p>
            <img src={story.image} alt="" className={`mt-6 aspect-[16/10] w-full object-cover ${"position" in story ? story.position : ""}`} />
            <div className="mt-8 grid gap-5 text-base leading-relaxed text-[#3a342e]">
              {story.body.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </article>
        ) : (
          <>
            <header className="relative flex min-h-[78vh] items-end justify-center overflow-hidden px-4 pt-32 pb-28 text-center text-white sm:min-h-[70vh]">
              <img
                src="/photos/place-overview.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" />
              <div className="relative z-10 mx-auto max-w-2xl pb-6">
                <p className="mx-auto inline-flex rounded-full border border-white/50 bg-black/20 px-4 py-1.5 text-xs tracking-wide backdrop-blur-sm">
                  Stories
                </p>
                <h1 className="mt-5 font-display text-5xl leading-none font-medium sm:text-7xl">
                  Our <span className="font-script text-[#e0b15a]">Blog</span>
                </h1>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/90">
                  Stories from northern and southern Tanzania: the parks, the mountain, the coast, and how a trip is actually planned.
                </p>
              </div>
            </header>
            <div className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-[#f6f3ee]">
              <div className="mx-auto max-w-6xl px-4 pt-10 pb-20">
            <div className="mx-auto max-w-3xl">
              <div className="overflow-hidden rounded-2xl border border-[#ddd4c8] bg-black text-left shadow-[0_16px_40px_rgba(42,38,34,0.12)]">
                <iframe
                  className="aspect-video w-full"
                  src="https://www.youtube-nocookie.com/embed/o50N3-OaGdM?rel=0"
                  title="An Adventure Through Africa in 4K, BBC Earth documentary"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-center text-[11px] tracking-[0.14em] text-[#8a8178] uppercase">BBC Earth · An Adventure Through Africa</p>
            </div>
            <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
              {filters.map((item) => {
                const on = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-xs ${on ? "border-[#2a2622] bg-[#2a2622] text-white" : "border-[#ddd4c8] bg-white text-[#3a342e]"}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map((post) => (
                <button
                  key={post.title}
                  type="button"
                  id={slug(post.title)}
                  onClick={() => setOpen(post.title)}
                  className="scroll-mt-28 text-left"
                >
                  <img src={post.image} alt="" className={`aspect-[4/3] w-full object-cover ${"position" in post ? post.position : ""}`} />
                  <p className="mt-3 text-[10px] tracking-[0.12em] text-[#8a8178] uppercase">
                    {post.category} <span className="px-0.5">|</span> {post.date}
                  </p>
                  <h2 className="mt-1.5 text-[15px] leading-snug font-medium text-[#2a2622]">{post.title}</h2>
                </button>
              ))}
            </div>
            <BlogBrief />
              </div>
            </div>
          </>
        )}
      </main>
    </SiteChrome>
  );
}

export function FaqPage() {
  const title = copy[useLang((state) => state.lang)].nav.faq;
  const items = [
    [
      "Where does the company work from?",
      "Kennedy Adventures Tanzania is based in Arusha. The route, the quote and the park bookings are written here. Guides, drivers and mountain crews live in Arusha and Moshi. You are not handed to another company at the park gate.",
    ],
    [
      "What trips do you actually run?",
      "Private safaris on the northern circuit, climbs on Kilimanjaro, Mount Meru and Ol Doinyo Lengai, and day trips that leave Arusha or Moshi in the morning and return the same evening. Zanzibar can be added after the bush. The safari remains the trip the office is organised to run.",
    ],
    [
      "Is every safari private?",
      "Most are. The vehicle and the guide are for your group, and you are not paired with strangers to fill the seats. A shared departure is opened only when there are enough seats to run it properly. If your dates do not match one, the private tour is the alternative.",
    ],
    [
      "Which parks are on a northern safari?",
      "Tarangire, Lake Manyara, the Ngorongoro Crater and the Serengeti, chosen for the month you travel. The eastern Serengeti can be a quieter first or last night. A fourth park is added only when it does not turn the day into a long drive.",
    ],
    [
      "When should we travel?",
      "From about December to March the herds and their calves are on the southern Serengeti. From June to October the bush is drier, wildlife gathers on rivers, and Tarangire is at its strongest. Tell us the month and we will say which parks fit it, and which ones do not.",
    ],
    [
      "Can we climb and then go on safari?",
      "Yes. Most guests climb while they are fresh, then go to the parks. The other way is possible if the dates require it. On Kilimanjaro the guide, cook and porters are part of the booking and stay from the first camp to the descent.",
    ],
    [
      "Is the price on the website the final price?",
      "No. It is a starting rate per person. The written quote names the park fees, the vehicle, the guide, the nights and the meals, and it marks what is excluded. Season and the choice of a mobile camp, a tented camp or a lodge change the figure. If a fee changes, the quote changes in writing before a deposit.",
    ],
    [
      "Who will be with us on the trip?",
      "The guide and the driver stay for the whole safari. They set the hour you leave and how long a sighting is worth. On the mountain the same crew stays through summit night. Day trips use guides from Arusha or Moshi who are back in town that evening. You can ask, before you pay, who will actually be with you.",
    ],
    [
      "Do you take families and honeymoon couples?",
      "Yes. A family route uses shorter drives, and the room is booked for a family. Tell us the ages before we draft it. A honeymoon is a private route for two, usually the crater and the Serengeti, then Zanzibar if you want the coast. The vehicle is not shared.",
    ],
    [
      "How do we start, and what if something is wrong on the trip?",
      "Send the month and who is travelling. The office drafts the route and the price. Nothing is held until you agree. On the road, tell the guide the same evening if a day was too long or a room was not what the quote described. The office in Arusha corrects it then, not after you have flown home.",
    ],
  ];
  return (
    <Frame title={title}>
      <p className="max-w-2xl text-muted">
        Practical answers about how Kennedy Adventures plans a trip, who travels with you, and what the starting price means.
      </p>
      <div className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
        {items.map(([q, a]) => (
          <details key={q} id={slug(q)} className="group scroll-mt-28 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Frame>
  );
}

const REVIEW_LINKS: Record<string, string> = {
  Google: "https://www.google.com/maps/search/?api=1&query=Kennedy+Adventures+Tanzania+Arusha",
  Tripadvisor: "https://www.tripadvisor.com/Search?q=Kennedy+Adventures+Tanzania",
  SafariBookings: "https://www.safaribookings.com/",
};

const OTHER_ABOUT_REVIEWS = [
  {
    source: "Tripadvisor",
    name: "James H.",
    date: "18 Apr 2026",
    stars: 5,
    text: "The price was clear before we paid. Machame was hard, and the crew looked after us on the mountain from the first camp to the summit night.",
    url: "https://www.tripadvisor.com/Search?q=Kennedy+Adventures+Tanzania",
  },
  {
    source: "SafariBookings",
    name: "Thomas K.",
    date: "4 Apr 2026",
    stars: 5,
    text: "We booked a seven-day northern circuit. Kennedy replied the same day, the vehicle stayed private, and the guide was with us from Tarangire through the Serengeti.",
    url: "https://www.safaribookings.com/",
  },
  {
    source: "Tripadvisor",
    name: "Markus B.",
    date: "28 Mar 2026",
    stars: 4,
    text: "Ngorongoro and the Serengeti on one private trip. The camp and the route were what we had asked for, with one person to write to.",
    url: "https://www.tripadvisor.com/Search?q=Kennedy+Adventures+Tanzania",
  },
  {
    source: "SafariBookings",
    name: "Claire D.",
    date: "16 Mar 2026",
    stars: 5,
    text: "Family safari with two children. The days were not too long, and the Serengeti camp was the one named on the quote before we paid.",
    url: "https://www.safaribookings.com/",
  },
  {
    source: "Tripadvisor",
    name: "Noah V.",
    date: "2 Mar 2026",
    stars: 5,
    text: "We asked for a quiet camp and got one. No surprise stops, and the vehicle stayed with us from the hotel in Arusha until the last day.",
    url: "https://www.tripadvisor.com/Search?q=Kennedy+Adventures+Tanzania",
  },
  {
    source: "SafariBookings",
    name: "Peter S.",
    date: "19 Feb 2026",
    stars: 5,
    text: "Machame climb. The mountain crew was organised from the first camp, and the park fees matched the quote we agreed in Arusha.",
    url: "https://www.safaribookings.com/",
  },
];

export function AboutPage() {
  const title = copy[useLang((state) => state.lang)].nav.about;
  const [teamFilm, setTeamFilm] = useState(false);
  const teamFrame = useRef<HTMLIFrameElement>(null);
  function playTeamFilm() {
    setTeamFilm(true);
    const send = () =>
      teamFrame.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "playVideo", args: [] }),
        "https://www.youtube-nocookie.com",
      );
    send();
    window.setTimeout(send, 200);
    window.setTimeout(send, 600);
  }
  const sections = [
    [
      "Why you choose us",
      "The vehicle is private, and the group is not paired with strangers to fill seats. The quote is written before you pay: park fees, the vehicle, the guide, the nights and the meals are named, and anything excluded is marked as excluded. You are not handed from a city desk to a different company at the park gate.\n\nThe route follows the month. We will take a day out of an itinerary if it is there only to lengthen the invoice. On Kilimanjaro the crew is booked with the climb and stays through summit night. After the trip, the same office in Arusha still answers.",
    ],
    [
      "Company history",
      "The company was built in Arusha for the northern parks and Kilimanjaro, not as a desk that resells another operator’s departures. Five years of private trips is the record we publish: the same town, the same crews, and routes we drive ourselves. That is long enough to know which camps earn the night, and which road times look fine on a map and fail in the afternoon.\n\nThe work has stayed narrow on purpose. Northern Tanzania, the mountain, and days out of Arusha and Moshi. We do not advertise a whole continent. When a guest asks for Zanzibar after the bush, we add it. The safari remains the trip we are organised to run.",
    ],
    [
      "Our team",
      "The office in Arusha writes the route, the quote and the park bookings. The guide who meets you has that plan. Drivers on the northern circuit know the gates, the fuel stops, and the difference between a sighting worth staying with and one that already has a line of vehicles.\n\nOn Kilimanjaro the mountain crew, guide, cook and porters, is part of the booking, not a detail added at the gate. They stay from the first camp to the descent. Day trips use guides from Moshi or Arusha who are back in town the same night. Before you pay, you can ask who will actually be with you.",
    ],
    [
      "Reviews",
      "Guests write on Google and on Tripadvisor. Those notes are the public record, and the standard they describe is the one we hire against: a private vehicle, a price that matched the quote, and a crew that did not rush the parks to make the next gate. A selection of those notes, with the star rating, is on the home page.\n\nA review is useful when it is specific. If a day was too long, or a camp was not what the quote described, we would rather read that than a line that only says the trip was wonderful. Tell us the month you are considering and we will show a recent route from that season.",
    ],
  ] as const;
  return (
    <SiteChrome>
      <main>
        <section className="relative flex h-[42vh] min-h-[240px] items-center justify-center overflow-hidden px-4 sm:h-[46vh] lg:h-[52vh] lg:max-h-[460px]">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/video/about-hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Kilimanjaro above the montane forest"
          />
          <div className="absolute inset-0 bg-[#071612]/60" />
          <div className="relative max-w-3xl text-center text-white">
            <h1 className="font-display text-5xl font-medium sm:text-7xl">{title}</h1>
            <p className="mt-4 text-lg sm:text-2xl">A northern safari, planned in Arusha and travelled with you.</p>
          </div>
        </section>
        <section className="bg-[#10241e] px-4 py-16 text-[#f6f1e7] sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
            <img
              src="/photos/purpose-visit.jpg"
              alt="Guests with a Kennedy Adventures guide"
              className="h-auto w-full rounded-[1.6rem] object-cover"
            />
            <div>
              <img
                src="/awards/world-travel-awards.png"
                alt="World Travel Awards"
                className="mb-4 ml-auto h-28 w-auto sm:h-32"
              />
              <p className="text-xs font-semibold tracking-[0.22em] text-[#e2b15a] uppercase">The origin of Kennedy Adventures</p>
              <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Our Story</h2>
              <div className="mt-5 grid gap-4 text-sm leading-relaxed text-[#f6f1e7]/85 sm:text-base">
                <p>
                  Kennedy Adventures Tanzania was built in Arusha for the northern parks and for Kilimanjaro. The route is written in this office. The people who drive it live in Arusha and Moshi.
                </p>
                <p>
                  For five years the work has stayed on this ground: private safaris, climbs, and day trips that return the same evening. The vehicle is for your group. The quote names the park fees, the guide and the nights before you pay.
                </p>
                <p>
                  The guide who meets you is the one who was booked. On the mountain the crew stays from the first camp to the descent. When the trip is over, the same office still answers.
                </p>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-16 grid max-w-6xl gap-10 md:grid-cols-2">
            <article id="mission" className="scroll-mt-28">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#e2b15a] uppercase">Kennedy Adventures</p>
              <h2 className="mt-2 font-display text-4xl font-medium">Mission</h2>
              <div className="mt-4 grid gap-4 text-sm leading-relaxed text-[#f6f1e7]/85 sm:text-base">
                <p>
                  We are the leading tour operator based in Arusha, Tanzania. We plan and design fantastic and incredible travel packages to the most popular and attractive destinations around Tanzania and East Africa.
                </p>
                <p>
                  Our trips give clients an unforgettable and wonderful opportunity to explore the beauty of Tanzania and East Africa in natural, cultural, adventure, and beach tourism.
                </p>
              </div>
            </article>
            <article id="vision" className="scroll-mt-28">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#e2b15a] uppercase">Kennedy Adventures</p>
              <h2 className="mt-2 font-display text-4xl font-medium">Vision</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#f6f1e7]/85 sm:text-base">
                To become a globally recognized leader in sustainable tourism, inspiring unforgettable memories while preserving the natural and cultural heritage of East Africa.
              </p>
            </article>
          </div>
          <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-2">
            {sections.map(([heading, body]) => (
              <article key={heading} id={slug(heading)} className={`scroll-mt-28 ${heading === "Reviews" || heading === "Our team" ? "md:col-span-2" : ""}`}>
                <p className="text-xs font-semibold tracking-[0.22em] text-[#e2b15a] uppercase">Kennedy Adventures</p>
                <h2 className="mt-2 font-display text-3xl font-medium">{heading}</h2>
                {heading === "Company history" ? (
                  <img
                    src="/photos/guests.jpg"
                    alt="Guests holding the Kennedy Adventures banner"
                    className="mt-4 h-auto w-full rounded-[1.4rem] object-cover"
                  />
                ) : null}
                {heading === "Our team" ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_16rem]">
                    <img
                      src="/photos/team-coast.jpg"
                      alt="A guest with the Kennedy Adventures team on the coast"
                      className="aspect-[4/5] w-full rounded-[1.4rem] object-cover object-[72%_center]"
                    />
                    <img
                      src="/photos/team-airport.jpg"
                      alt="Travellers met by Kennedy Adventures at the airport"
                      className="aspect-[4/5] w-full rounded-[1.4rem] object-cover object-center"
                    />
                    <img
                      src="/photos/team-welcome.jpg"
                      alt="The Kennedy Adventures team with guests at the airport"
                      className="aspect-[4/5] w-full rounded-[1.4rem] object-cover object-[center_30%]"
                    />
                    <div className="relative overflow-hidden rounded-[1.4rem] bg-black sm:col-span-2 lg:col-span-1">
                      <iframe
                        ref={teamFrame}
                        className="aspect-[9/16] w-full"
                        src="https://www.youtube-nocookie.com/embed/n1icU5MogDY?enablejsapi=1&rel=0&playsinline=1"
                        title="Kennedy Adventures Tanzania team film"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                      {teamFilm ? null : (
                        <button
                          type="button"
                          onClick={playTeamFilm}
                          className="group absolute inset-0"
                          aria-label="Play team film"
                        >
                          <img
                            src="/photos/team-film.jpg"
                            alt=""
                            className="h-full w-full object-cover object-center"
                          />
                          <span className="absolute inset-0 bg-ink/15" />
                          <span className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-[#FF0033] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition group-hover:scale-105">
                            <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7 fill-current" aria-hidden>
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : null}
                {heading === "Reviews" ? (
                  <>
                    <ElfsightReviews className="mt-5" />
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {OTHER_ABOUT_REVIEWS.map((review) => (
                        <article key={`${review.source}-${review.name}`} className="rounded-[1.2rem] border border-white/15 bg-white/5 p-4">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-xs font-semibold tracking-wide text-[#e2b15a] uppercase">{review.source}</p>
                            <span className="inline-flex gap-0.5 text-gold" aria-label={`${review.stars} out of 5 stars`}>
                              {Array.from({ length: 5 }, (_, index) => (
                                <Star key={index} className={`h-3.5 w-3.5 ${index < review.stars ? "fill-gold" : "fill-transparent"}`} />
                              ))}
                            </span>
                          </div>
                          <p className="mt-3 text-sm leading-relaxed text-[#f6f1e7]/85">{review.text}</p>
                          <p className="mt-4 text-sm font-semibold">{review.name}</p>
                          <p className="text-xs text-[#f6f1e7]/55">{review.date}</p>
                          <a
                            href={"url" in review && review.url ? review.url : REVIEW_LINKS[review.source]}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-flex rounded-full border border-[#e2b15a]/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#e2b15a] uppercase"
                          >
                            Read more
                          </a>
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="mt-3 grid gap-3 text-sm leading-relaxed text-[#f6f1e7]/80">
                    {body.split("\n\n").map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
          <div className="mx-auto mt-16 max-w-6xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#e2b15a] uppercase">Kennedy Adventures</p>
            <h2 className="mt-2 font-display text-3xl font-medium">Arusha, Tanzania</h2>
            <div className="mt-4 overflow-hidden rounded-[1.4rem] border border-white/15">
              <iframe
                title="Map of Arusha, Tanzania"
                src="https://maps.google.com/maps?q=Arusha%2C%20Tanzania&z=13&hl=en&output=embed"
                className="h-80 w-full sm:h-[28rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}

export function ContactsPage() {
  const title = copy[useLang((state) => state.lang)].nav.contacts;
  const [open, setOpen] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const entry = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    setSent(true);
    event.currentTarget.reset();
    openInquiryWhatsApp(entry);
    void emailInquiry(entry);
  }

  const options = ["Send your request", "Our contacts", "Chat on WhatsApp", "Follow us on social media"];
  useOpenFromHash(options, setOpen);

  return (
    <Frame title={title}>
      <p className="max-w-2xl text-muted">Choose how you want to reach us. The details open inside that option.</p>
      <ul className="mt-6 grid max-w-3xl gap-3">
        {options.map((heading) => {
          const on = open === heading;
          return (
            <li id={slug(heading)} key={heading} className={`scroll-mt-28 rounded-card border ${on ? "border-ink bg-cream" : "border-line bg-paper"}`}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : heading)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-lg font-semibold">{heading}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${on ? "rotate-180" : ""}`} />
              </button>
              {on && heading === "Send your request" ? (
                <form onSubmit={onSubmit} className="grid gap-3 px-5 pb-5">
                  <input name="name" required placeholder="Name" className="rounded-xl border border-line bg-paper px-3 py-3" />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email"
                    className="rounded-xl border border-line bg-paper px-3 py-3"
                  />
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Month, group size, and the route you want"
                    className="rounded-xl border border-line bg-paper px-3 py-3"
                  />
                  <button type="submit" className="h-11 rounded-full bg-forest font-semibold text-paper">
                    Send inquiry
                  </button>
                  {sent ? <p className="text-sm text-forest-dark">Sent. WhatsApp is open with your details, and a copy is on its way to our email.</p> : null}
                </form>
              ) : null}
              {on && heading === "Our contacts" ? (
                <div className="px-5 pb-5 text-sm leading-relaxed text-muted">
                  <p>
                    The office is in Arusha. Call{" "}
                    <a href={`tel:${PHONE}`} className="font-semibold text-forest">
                      {PHONE_LABEL}
                    </a>
                    , write on WhatsApp, or email{" "}
                    <a href={`mailto:${EMAIL}`} className="font-semibold text-forest">
                      {EMAIL}
                    </a>
                    . We answer the same day, including the evening before a departure, with the month, the group size and a first route.
                  </p>
                </div>
              ) : null}
              {on && heading === "Chat on WhatsApp" ? (
                <div className="px-5 pb-5">
                  <p className="text-sm text-muted">
                    WhatsApp is the fastest way to ask about a month, a park, or a change to a quote. The same number used on this site opens the chat.
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex h-11 items-center rounded-full bg-[#25D366] px-5 font-semibold text-white"
                  >
                    Open WhatsApp
                  </a>
                </div>
              ) : null}
              {on && heading === "Follow us on social media" ? (
                <div className="px-5 pb-5 text-sm leading-relaxed text-muted">
                  <p>Photographs and short notes from recent trips are posted on YouTube, Instagram and LinkedIn.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={YOUTUBE} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center rounded-full bg-[#FF0000] px-5 font-semibold text-white">
                      Open YouTube
                    </a>
                    <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center rounded-full bg-[#E1306C] px-5 font-semibold text-white">
                      Open Instagram
                    </a>
                    <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center rounded-full bg-[#0A66C2] px-5 font-semibold text-white">
                      Open LinkedIn
                    </a>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

function PhotoNotes({
  intro,
  items,
}: {
  intro: string;
  items: { heading: string; image: string; body: string; position?: string; frame?: string }[];
}) {
  return (
    <>
      <p className="max-w-2xl text-muted">{intro}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <article id={slug(item.heading)} key={item.heading} className="scroll-mt-28 overflow-hidden rounded-card border border-line bg-paper">
            <img src={item.image} alt="" className={`w-full object-cover ${item.frame ?? "h-52"} ${item.position ?? "object-center"}`} />
            <div className="p-5">
              <h2 className="text-lg font-semibold">{item.heading}</h2>
              <div className="mt-2">
                <Explanation text={item.body} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export function ItinerariesPage() {
  const title = copy[useLang((state) => state.lang)].nav.itineraries;
  const items = [
    {
      heading: "Private tour",
      image: "/photos/itinerary-private-sundown.jpg",
      body: "The vehicle is yours. The guide stays with your group, and the day stops when a sighting is worth it. You are not paired with another party to fill the seats. Park fees, the vehicle, the guide and the nights are named in the quote before you pay.\n\nThis is how most of our northern safaris and climbs are run. The route can still follow the month, because a private vehicle can go where the animals are instead of holding a fixed loop for strangers.",
    },
    {
      heading: "Group joining / shared tour",
      image: "/photos/itinerary-group-toast.jpg",
      body: "A shared departure is the seat rate, for travellers who accept a set route and a vehicle that is not only theirs. The parks, the nights and the pace are agreed before anyone joins. You take a place on that departure. You do not redesign it on the morning you arrive.\n\nWe open a shared date only when there are enough seats to run it properly. If your dates do not match one, the private tour is the alternative, and we will say so rather than invent a group.",
    },
    {
      heading: "Family friendly tour",
      image: "/photos/itinerary-family.jpg",
      body: "Planned for parents travelling with children. Drives are shorter, one park is often enough for a day, and the room is booked for a family rather than a single tent on a ridge. Arusha National Park, Tarangire and the crater suit this better than a long push to the far northern Serengeti.\n\nAges decide the route. Tell us how old the children are before we draft it, and we will leave out the days that are only long. A night climb and a very young child are not the same trip.",
    },
    {
      heading: "Honeymoon tour",
      image: "/photos/itinerary-honeymoon-toast.jpg",
      body: "A private route for two. The room is booked as a couple’s room, not a standard twin added at the gate. The usual shape is the crater and the Serengeti, then Zanzibar if you want the coast after the bush. The pace leaves one day that is not a transfer.\n\nThe starting rates for the honeymoon packages are on Pricing. This page is how the trip is arranged: the vehicle is not shared, and the rooms are reserved for two before you fly.",
    },
  ];
  return (
    <SiteChrome>
      <main className="bg-[#f3efe6] pt-24 pb-20">
        <div className="mx-auto w-full max-w-6xl px-4">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#9a6b2f] uppercase">Four ways to travel</p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-tight font-medium text-[#1c2b24] sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3c4a40]">
            A private vehicle, a shared seat, a route for children, or a week for two. The photograph is the shape of that trip.
          </p>
        </div>
        <div className="mx-auto mt-12 w-full max-w-6xl space-y-8 px-4">
          {items.map((item, index) => (
            <article
              key={item.heading}
              id={slug(item.heading)}
              className="scroll-mt-28 overflow-hidden rounded-[1.75rem] bg-[#1c2b24] text-[#f6f1e7] shadow-lg md:grid md:grid-cols-2"
            >
              <img
                src={item.image}
                alt=""
                className={`h-64 w-full object-cover md:h-full md:min-h-[22rem] ${index % 2 ? "md:order-2" : ""}`}
              />
              <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12">
                <p className="font-display text-sm tracking-[0.2em] text-[#e2b15a]">0{index + 1}</p>
                <h2 className="mt-2 font-display text-4xl leading-tight font-medium">{item.heading}</h2>
                <div className="mt-5 grid gap-4">
                  {item.body.split("\n\n").map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-[#f6f1e7]/85">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </SiteChrome>
  );
}

export function PurposePage() {
  const title = copy[useLang((state) => state.lang)].nav.purpose;
  return (
    <Frame title={title}>
      <PhotoNotes
        intro="A safari already pays park fees and employs people in Arusha and Moshi. This is how we keep that honest. It is not a claim that a week in the bush funds a project we do not run."
        items={[
          {
            heading: "Fees that stay in the parks",
            image: "/photos/purpose-parks.jpg",
            frame: "h-auto",
            body: "The conservation fee and the crater service fee are part of the quote, and they are paid to the parks. They are not kept as a quiet markup. We name them so you can see the difference between the vehicle and the land.\n\nThat is the practical support a safari gives the parks: the fee for the days you are actually inside, not a brochure promise.",
          },
          {
            heading: "Work that stays here",
            image: "/photos/purpose-work.jpg",
            position: "object-center",
            frame: "h-auto",
            body: "Guides, drivers and mountain crews live in Arusha and Moshi. The trip is not handed to another company at the gate. A coffee visit, or a walk on land where people have agreed to receive you, is added only when you ask for it, and it is paid as a visit.\n\nIt is not dressed up as charity. The people who host you are paid for that time, and the crew who drive you are the ones briefed on your route.",
          },
          {
            heading: "What we will not invent",
            image: "/photos/purpose-promise.jpg",
            frame: "h-auto",
            body: "We do not attach your booking to a school, a well or a foundation we do not operate. If you want to give to a named project, ask, and we will say which one is real. We will not print a logo to make a safari look generous.\n\nWhat we can promise is a crew from here, a price that matches the quote, and fees that reach the parks you visit.",
          },
        ]}
      />
    </Frame>
  );
}

export function CampsPage() {
  const title = copy[useLang((state) => state.lang)].nav.camps;
  return (
    <Frame title={title}>
      <PhotoNotes
        intro="Five places we book when the route calls for a named lodge or camp. The quote says which one, and the rate changes with that choice."
        items={[
          {
            heading: "Four Seasons Safari Lodge",
            image: "/photos/lodge-fourseasons.jpg",
            body: "A full lodge inside the Serengeti. The rooms open toward the plains, and the stay is for guests who want walls, a pool and the migration country outside. We name it on the quote when this is the Serengeti night, not as a surprise upgrade.",
          },
          {
            heading: "Sayari Camp",
            image: "/photos/lodge-sayari.jpg",
            body: "A tented camp in the northern Serengeti, used when the herds are on the Mara River side. You sleep under canvas, close to the bush, with the plains in front of the camp. It is booked for those months, not as an address that works in every season.",
          },
          {
            heading: "Ngorongoro Crater Lodge",
            image: "/photos/lodge-crater.jpg",
            body: "On the crater rim. The suites look over the highlands, and the morning drive goes down to the floor. It is the lodge night when the crater is the point of the day, then out before the afternoon traffic builds.",
          },
          {
            heading: "Maramboi Tented Lodge",
            image: "/photos/lodge-maramboi.jpg",
            body: "Between Tarangire and Lake Manyara. The tents sit on platforms toward the lake and the Rift, about ten minutes from the Tarangire gate. It is the practical night when the route uses both parks and you do not want to drive back to Arusha.",
          },
          {
            heading: "Lake Manyara Tree Lodge",
            image: "/photos/lodge-manyara.jpg",
            body: "Inside Lake Manyara National Park, with rooms raised in the groundwater forest. It is the night for guests who want to sleep in the park after the forest and the lake, rather than leaving for town when the gate closes.",
          },
        ]}
      />
    </Frame>
  );
}
