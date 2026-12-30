import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/gallery")({ component: GalleryPage });
