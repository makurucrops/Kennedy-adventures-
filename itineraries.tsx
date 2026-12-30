import { createFileRoute } from "@tanstack/react-router";
import { ItinerariesPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/itineraries")({ component: ItinerariesPage });
