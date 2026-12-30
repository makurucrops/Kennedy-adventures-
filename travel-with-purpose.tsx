import { createFileRoute } from "@tanstack/react-router";
import { PurposePage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/travel-with-purpose")({ component: PurposePage });
