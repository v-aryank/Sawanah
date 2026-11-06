export type BookPageType =
  | "frontispiece"
  | "essay"
  | "contents"
  | "prose"
  | "plate"
  | "gallery"
  | "project"
  | "diagram"
  | "timeline"
  | "catalog"
  | "documents"
  | "notes"
  | "map"
  | "references"
  | "colophon";

export type BookPage = {
  id: string;
  number: number;
  chapter: string;
  title: string;
  type: BookPageType;
  eyebrow?: string;
  paragraphs?: string[];
};

export const bookTitle = "The Luminous Isles";
export const bookSubtitle = "A field journal of the southern ocean";
export const bookCollection = "The Marlowe Natural History Archive";

export const bookPages: BookPage[] = [
  {
    id: "frontispiece",
    number: 1,
    chapter: "Opening leaves",
    title: "The Luminous Isles",
    type: "frontispiece",
    eyebrow: "A naturalist’s journal · 1874",
  },
  {
    id: "introduction",
    number: 2,
    chapter: "Opening leaves",
    title: "A note on distant shores",
    type: "essay",
    eyebrow: "Introduction",
    paragraphs: [
      "There are places that seem to have been left unfinished by the world. The charts mark their headlands, the tides sound their bays, and still the island keeps a portion of itself for the patient observer.",
      "I set down these pages after a season among the outer islands, where the morning mist hangs low over the water and every ledge is green with a life older than our instruments can name.",
      "What follows is not a complete account. It is a record of small encounters: a fern uncurling after rain, a bird’s call before first light, and the steady kindness of a crew who knew these waters better than any map.",
    ],
  },
  {
    id: "contents",
    number: 3,
    chapter: "Opening leaves",
    title: "Contents",
    type: "contents",
    eyebrow: "A guide to the volume",
  },
  {
    id: "preface",
    number: 4,
    chapter: "Opening leaves",
    title: "Before the crossing",
    type: "prose",
    eyebrow: "Preface",
    paragraphs: [
      "The schooner Wren cleared the harbour on the third of April, with a fair wind and a sky the colour of pewter. Our instruments were few; our expectations, not yet disciplined by the sea.",
      "I carried a field glass, two notebooks, and a small press for the flowers I hoped to find. The crew carried what mattered more: sound judgement, spare line, and a familiarity with weather that no printed almanac could impart.",
    ],
  },
  {
    id: "first-light",
    number: 5,
    chapter: "I · The crossing",
    title: "At the edge of morning",
    type: "prose",
    eyebrow: "Chapter I · The crossing",
    paragraphs: [
      "On the ninth morning the clouds parted without warning. We saw land first as a change in the light: a pale line beyond the swell, then a dark ridge rising from the horizon like the back of some enormous sleeping animal.",
      "No one spoke for several minutes. The mate took the glass from my hand and named the headland. He had seen it once, twenty years before, and remembered the shape of the cloud that always gathered above it.",
      "By noon the water had altered from iron grey to a clear and impossible green. Beneath the surface the rocks showed through, each one fringed with weed, while flying fish lifted in bright strokes from the bow.",
    ],
  },
  {
    id: "island-plate",
    number: 6,
    chapter: "I · The crossing",
    title: "The western inlet",
    type: "plate",
    eyebrow: "Plate I · Copper engraving",
  },
  {
    id: "shoreline",
    number: 7,
    chapter: "II · Shore studies",
    title: "Things found at the waterline",
    type: "gallery",
    eyebrow: "Shore studies · 12–16 April",
  },
  {
    id: "station",
    number: 8,
    chapter: "II · Shore studies",
    title: "A station above the cove",
    type: "project",
    eyebrow: "Field station no. 02",
  },
  {
    id: "instruments",
    number: 9,
    chapter: "III · Observations",
    title: "The tide table & sounding line",
    type: "diagram",
    eyebrow: "Instrument notes · Fig. 4",
  },
  {
    id: "days",
    number: 10,
    chapter: "III · Observations",
    title: "Thirty days ashore",
    type: "timeline",
    eyebrow: "Journal chronology",
  },
  {
    id: "specimens",
    number: 11,
    chapter: "III · Observations",
    title: "Selected specimens",
    type: "catalog",
    eyebrow: "Collection register · 01—03",
  },
  {
    id: "papers",
    number: 12,
    chapter: "IV · The archive",
    title: "Papers from the voyage",
    type: "documents",
    eyebrow: "Archive folio · 1874",
  },
  {
    id: "margin",
    number: 13,
    chapter: "IV · The archive",
    title: "Notes in the margin",
    type: "notes",
    eyebrow: "From the pocket journal",
  },
  {
    id: "chart",
    number: 14,
    chapter: "IV · The archive",
    title: "A chart of the outer isles",
    type: "map",
    eyebrow: "Chart III · Hand-drawn at sea",
  },
  {
    id: "sources",
    number: 15,
    chapter: "Closing leaves",
    title: "Sources & further reading",
    type: "references",
    eyebrow: "Selected bibliography",
  },
  {
    id: "colophon",
    number: 16,
    chapter: "Closing leaves",
    title: "Colophon",
    type: "colophon",
    eyebrow: "The end of the volume",
  },
];