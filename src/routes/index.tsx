import { createFileRoute } from "@tanstack/react-router";
import { AntiqueBook } from "@/components/book/antique-book";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Luminous Isles | Marlowe Natural History Archive" },
      { name: "description", content: "Open an antique digital field journal and explore the illustrated voyage of Edmund Vale through the southern ocean, 1874." },
      { property: "og:title", content: "The Luminous Isles | Marlowe Natural History Archive" },
      { property: "og:description", content: "An interactive antique field journal from the Marlowe Natural History Archive." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <AntiqueBook />;
}