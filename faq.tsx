import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/faq")({ component: FaqPage });
