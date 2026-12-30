import type { ReactNode } from "react";

function Seal({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 88 64" className="h-14 w-20 shrink-0 text-gold" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function WorldTravel() {
  return (
    <Seal label="World Travel Awards">
      <circle cx="44" cy="26" r="18" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="44" cy="26" rx="8" ry="18" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M26 26h36M30 18h28M30 34h28" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M28 44h32l-4 8H32z" fill="currentColor" />
      <text x="44" y="50" textAnchor="middle" fill="var(--color-paper)" fontSize="5" fontFamily="Georgia, serif">
        AWARDS
      </text>
    </Seal>
  );
}

function Travelife() {
  return (
    <Seal label="Travelife">
      <path d="M18 40c8-18 14-22 16-28 2 8 2 16-2 28" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M34 18c6 6 8 14 6 22" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <text x="40" y="30" fill="currentColor" fontSize="9" fontFamily="Georgia, serif">
        Travelife
      </text>
      <text x="40" y="42" fill="currentColor" fontSize="6" fontFamily="Georgia, serif">
        Certified
      </text>
    </Seal>
  );
}

function BCorp() {
  return (
    <Seal label="B Corp">
      <circle cx="30" cy="32" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="30" y="38" textAnchor="middle" fill="currentColor" fontSize="18" fontFamily="Georgia, serif">
        B
      </text>
      <text x="52" y="28" fill="currentColor" fontSize="7" fontFamily="Georgia, serif">
        Certified
      </text>
      <text x="52" y="40" fill="currentColor" fontSize="7" fontFamily="Georgia, serif">
        B Corp
      </text>
    </Seal>
  );
}

function UnTourism() {
  return (
    <Seal label="UN Tourism">
      <circle cx="28" cy="30" r="14" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M22 30c2-6 10-6 12 0s-2 8-6 8-8-2-6-8z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text x="48" y="28" fill="currentColor" fontSize="8" fontFamily="Georgia, serif">
        UN
      </text>
      <text x="48" y="40" fill="currentColor" fontSize="7" fontFamily="Georgia, serif">
        Tourism
      </text>
    </Seal>
  );
}

function Kpap() {
  return (
    <Seal label="KPAP">
      <text x="8" y="36" fill="currentColor" fontSize="16" fontFamily="Georgia, serif" letterSpacing="1">
        KPAP
      </text>
      <path d="M8 42h52" stroke="currentColor" strokeWidth="1" />
    </Seal>
  );
}

function LeaveNoTrace() {
  return (
    <Seal label="Leave No Trace">
      <rect x="6" y="12" width="28" height="40" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <text x="20" y="26" textAnchor="middle" fill="currentColor" fontSize="6" fontFamily="Georgia, serif">
        Leave
      </text>
      <text x="20" y="35" textAnchor="middle" fill="currentColor" fontSize="6" fontFamily="Georgia, serif">
        No
      </text>
      <text x="20" y="44" textAnchor="middle" fill="currentColor" fontSize="6" fontFamily="Georgia, serif">
        Trace
      </text>
      <text x="40" y="36" fill="currentColor" fontSize="8" fontFamily="Georgia, serif">
        Partner
      </text>
    </Seal>
  );
}

function UhuruTorch() {
  return (
    <Seal label="Uhuru Torch">
      <path d="M30 34c0-8 6-12 6-18 4 6 8 10 8 18a7 7 0 0 1-14 0z" fill="currentColor" />
      <rect x="33" y="38" width="8" height="8" fill="currentColor" />
      <path d="M24 48h24" stroke="currentColor" strokeWidth="2" />
      <text x="44" y="60" textAnchor="middle" fill="currentColor" fontSize="6" fontFamily="Georgia, serif">
        UHURU TORCH
      </text>
    </Seal>
  );
}

function Atta() {
  return (
    <Seal label="ATTA">
      <text x="4" y="38" fill="currentColor" fontSize="18" fontFamily="Georgia, serif">
        ATTA
      </text>
      <path d="M62 40c-6 8-16 10-16 0s8-16 16-8" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </Seal>
  );
}

function TravelersChoice() {
  return (
    <Seal label="Tripadvisor Travelers' Choice">
      <path d="M44 16c-8 4-14 12-14 20h8c0-5 3-10 6-12 3 2 6 7 6 12h8c0-8-6-16-14-20z" fill="currentColor" />
      <text x="44" y="52" textAnchor="middle" fill="currentColor" fontSize="6" fontFamily="Georgia, serif">
        TRAVELERS' CHOICE
      </text>
    </Seal>
  );
}

export type AwardBody = {
  name: string;
  detail: string;
  story: string;
  href: string;
  local: boolean;
  mark: ReactNode;
};

export const TRIPADVISOR_URL = "https://www.tripadvisor.com/TravelersChoice";

export const AWARD_BODIES: AwardBody[] = [
  {
    name: "World Travel Awards",
    detail: "Tanzania tour operator awards",
    local: true,
    href: "https://www.worldtravelawards.com",
    story:
      "World Travel Awards asks the travel industry to vote for companies that run excellent trips. In Tanzania the honour is Leading Tour Operator. A company based in Arusha is considered when guests, agents and the trade name it for the way it handles safaris and climbs.",
    mark: <WorldTravel />,
  },
  {
    name: "Travelife",
    detail: "Sustainability certification",
    local: false,
    href: "https://www.travelife.info",
    story:
      "Travelife audits how a company treats its staff, its guests and the places it visits. An Arusha operator earns the mark by opening its wages, waste and supplier records, then passing the audit.",
    mark: <Travelife />,
  },
  {
    name: "B Corp",
    detail: "Certified B Corporation",
    local: false,
    href: "https://www.bcorporation.net",
    story:
      "B Corp certifies businesses that meet a measured social and environmental standard. A tourism company qualifies by scoring on workers, community and the land, then writing that duty into how the company is run.",
    mark: <BCorp />,
  },
  {
    name: "UN Tourism",
    detail: "Affiliate membership",
    local: false,
    href: "https://www.untourism.int",
    story:
      "UN Tourism is the United Nations agency for tourism. Affiliate membership is for companies and institutions that work in the sector and accept its standards for responsible travel.",
    mark: <UnTourism />,
  },
  {
    name: "KPAP",
    detail: "Kilimanjaro Porters Assistance Project",
    local: true,
    href: "https://kiliporters.org",
    story:
      "KPAP, part of the Kilimanjaro Responsible Trekking Organisation, checks climbers’ crews on the mountain above Moshi and Arusha. A company becomes a partner when porters are paid fairly, carry a fair load, and have food, shelter and clothing.",
    mark: <Kpap />,
  },
  {
    name: "Leave No Trace",
    detail: "Partner programme",
    local: false,
    href: "https://lnt.org",
    story:
      "Leave No Trace trains people to leave trails, camps and parks as they found them. A partner company teaches those practices to guides and guests before a safari or a climb.",
    mark: <LeaveNoTrace />,
  },
  {
    name: "Uhuru Torch",
    detail: "National honour, Tanzania",
    local: true,
    href: "https://en.wikipedia.org/wiki/Uhuru_Torch",
    story:
      "The Uhuru Torch is a national symbol of Tanzania, first lit on Kilimanjaro in 1961. Bearers are people and organisations asked to carry it because their work is judged to have served the country.",
    mark: <UhuruTorch />,
  },
  {
    name: "ATTA",
    detail: "African Travel and Tourism Association",
    local: true,
    href: "https://www.atta.travel",
    story:
      "ATTA is the association for companies selling and operating travel in Africa. Operators in Arusha join by working to its standard for how African trips are sold and run.",
    mark: <Atta />,
  },
  {
    name: "Tripadvisor",
    detail: "Travelers' Choice awards",
    local: false,
    href: TRIPADVISOR_URL,
    story:
      "Tripadvisor Travelers’ Choice is drawn from guest reviews over the year. A company receives it when travellers consistently rate the trips, the guides and the way problems were handled.",
    mark: <TravelersChoice />,
  },
];
