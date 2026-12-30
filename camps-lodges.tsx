import { createFileRoute } from "@tanstack/react-router";
import { CampsPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/camps-lodges")({ component: CampsPage });
