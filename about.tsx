import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/about")({ component: AboutPage });
