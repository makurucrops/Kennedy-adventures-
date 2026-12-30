import { createFileRoute } from "@tanstack/react-router";
import { ContactsPage } from "@/components/site/inner-pages";

export const Route = createFileRoute("/contacts")({ component: ContactsPage });
