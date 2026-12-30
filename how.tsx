import { createFileRoute } from "@tanstack/react-router";
import { HowPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/how")({ component: HowPage });
