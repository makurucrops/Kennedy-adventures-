import { createFileRoute } from "@tanstack/react-router";
import { DayTripsPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/day-trips")({ component: DayTripsPage });
