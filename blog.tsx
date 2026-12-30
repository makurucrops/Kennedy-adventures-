import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/blog")({ component: BlogPage });
