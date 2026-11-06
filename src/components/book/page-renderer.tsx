import { bookPages, type BookPage } from "@/lib/book-data";
import islandEngraving from "@/assets/field-atlas-engraving.jpg";

type PageRendererProps = {
  page: BookPage;
  onSelectPage: (pageNumber: number) => void;
};

function PageFrame({
  page,
  side,
  children,
}: {
  page: BookPage;
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <article className={`book-page page-${side}`} aria-label={`Page ${page.number}: ${page.title}`}>
      <div className="page-running-head">
        <span>{side === "left" ? "Marlowe Archive" : page.chapter}</span>
        <span className="running-rule" />
        <span>{String(page.number).padStart(2, "0")}</span>
      </div>
      <div className={`page-content page-content-${page.type}`}>{children}</div>
      <div className="page-footer">
        <span>{side === "left" ? "The Luminous Isles" : "Field Journal · 1874"}</span>
        <span className="footer-flourish">✳</span>
        <span>{page.number}</span>
      </div>
    </article>
  );
}

function OrnamentalRule() {
  return <div className="ornamental-rule" aria-hidden="true"><span>✳</span></div>;
}

function PageContent({ page, onSelectPage }: PageRendererProps) {
  switch (page.type) {
    case "frontispiece":
      return (
        <div className="frontispiece-content">
          <p className="page-eyebrow">A naturalist’s journal · 1874</p>
          <OrnamentalRule />
          <h1>The Luminous<br />Isles</h1>
          <p className="frontispiece-subtitle">A field journal of the southern ocean</p>
          <img src={islandEngraving} alt="Antique engraving of a tropical island inlet and sailing vessel" width={1024} height={1400} />
          <p className="frontispiece-credit">Collected and annotated by<br /><strong>Edmund Vale</strong></p>
        </div>
      );
    case "essay":
    case "prose":
      return (
        <div className="prose-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <OrnamentalRule />
          {page.paragraphs?.map((paragraph, index) => (
            <p className={index === 0 ? "drop-cap" : ""} key={paragraph}>{paragraph}</p>
          ))}
          {page.number === 5 && <p className="page-footnote"><sup>1</sup> The crew’s original log places this sighting at 06:40 by the ship’s clock.</p>}
        </div>
      );
    case "contents":
      return (
        <div className="contents-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <OrnamentalRule />
          <div className="contents-list">
            {bookPages.map((entry) => (
              <button key={entry.id} onClick={() => onSelectPage(entry.number)} aria-label={`Go to page ${entry.number}, ${entry.title}`}>
                <span className="contents-chapter">{entry.chapter}</span>
                <span className="contents-title">{entry.title}</span>
                <span className="contents-dots" />
                <span className="contents-page">{entry.number}</span>
              </button>
            ))}
          </div>
        </div>
      );
    case "plate":
      return (
        <div className="plate-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <figure>
            <img src={islandEngraving} alt="The western inlet, with fern-covered cliffs and a schooner at anchor" width={1024} height={1400} />
            <figcaption><span>Fig. I</span> The western inlet, observed from the lower ridge at first light.</figcaption>
          </figure>
          <p className="plate-note">The cliffs rise sheer above the tide line, their ledges softened by a dense growth of tree fern.</p>
        </div>
      );
    case "gallery":
      return (
        <div className="gallery-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <div className="gallery-grid">
            {["Salt fern · gathered after rain", "The northern rock pools", "A shell from the outer reef"].map((caption, index) => (
              <figure key={caption} className={`gallery-plate gallery-plate-${index + 1}`}>
                <img src={islandEngraving} alt="Sepia field engraving from the island collection" width={1024} height={1400} />
                <figcaption><span>Plate {index + 2}.</span> {caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="gallery-note">Three impressions from the eastern shore, recorded on the same afternoon.</p>
        </div>
      );
    case "project":
      return (
        <div className="project-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <div className="project-image"><img src={islandEngraving} alt="The sheltered cove beneath the field station" width={1024} height={1400} /></div>
          <p className="project-intro">A shelter built lightly, set above the reach of the spring tide and close enough to the stream for daily use.</p>
          <dl className="spec-list">
            <div><dt>Position</dt><dd>South-facing ridge</dd></div>
            <div><dt>Materials</dt><dd>Driftwood · sailcloth</dd></div>
            <div><dt>Season</dt><dd>April—May, 1874</dd></div>
            <div><dt>Survey no.</dt><dd>02 / West inlet</dd></div>
          </dl>
        </div>
      );
    case "diagram":
      return (
        <div className="diagram-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <p className="diagram-deck">A sounding line of one hundred fathoms, marked at each ten. Readings taken against the ebb.</p>
          <div className="instrument-drawing" role="img" aria-label="Annotated diagram of a tide gauge and sounding line">
            <div className="tide-gauge"><span className="gauge-mark mark-one">10</span><span className="gauge-mark mark-two">20</span><span className="gauge-mark mark-three">30</span><span className="gauge-float" /></div>
            <div className="diagram-callout callout-one">Bronze float<br />on a hemp line</div>
            <div className="diagram-callout callout-two">Brass rule<br />graduated in feet</div>
            <div className="diagram-baseline" />
          </div>
          <div className="diagram-legend"><span><i className="legend-dot" />High water</span><span><i className="legend-line" />Observed depth</span><span>Scale · 1:12</span></div>
          <p className="diagram-caption">Fig. 4 · Tide gauge assembled from the ship’s spare instruments.</p>
        </div>
      );
    case "timeline":
      return (
        <div className="timeline-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <div className="timeline-list">
            {[
              ["03 APR", "Cleared the harbour", "A light wind carried us beyond the breakwater."],
              ["09 APR", "Land at first light", "The western ridge emerged under a low cloud."],
              ["14 APR", "First landing", "Made the cove in the ship’s longboat before noon."],
              ["22 APR", "The spring tide", "Marked the high-water line in the lower inlet."],
              ["02 MAY", "The Wren departs", "Left two weeks of observations with the island keeper."],
            ].map(([date, title, description]) => <div className="timeline-event" key={date}><span className="timeline-date">{date}</span><span className="timeline-marker" /><div><h3>{title}</h3><p>{description}</p></div></div>)}
          </div>
        </div>
      );
    case "catalog":
      return (
        <div className="catalog-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <div className="specimen-list">
            {[
              ["01", "Cyathea insularis", "Tree fern · frond and spore case", "West inlet · 16 April"],
              ["02", "Littorina minor", "Shore shell · upper tidal mark", "North point · 19 April"],
              ["03", "Sterna alba", "White tern · adult plumage", "Outer reef · 23 April"],
            ].map(([num, name, detail, place]) => <article className="specimen-entry" key={num}><div className={`specimen-sketch specimen-sketch-${num}`} aria-hidden="true"><span>{num}</span></div><div><span className="specimen-number">No. {num}</span><h3>{name}</h3><p>{detail}</p><small>{place}</small></div></article>)}
          </div>
          <p className="catalog-footnote">Specimens pressed, dried, or sketched in situ. Original labels retained.</p>
        </div>
      );
    case "documents":
      return (
        <div className="documents-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <p className="document-intro">Three surviving leaves from the ship’s paper archive.</p>
          <div className="document-stack">
            <article className="document-leaf"><span className="document-stamp">WREN · 1874</span><small>SHIP’S LOG · APRIL 9</small><p>“Land in sight upon the port bow. Barometer steady. Soundings irregular nearer the shelf.”</p><span className="document-signature">E. Vale</span></article>
            <article className="document-leaf document-letter"><small>LETTER · MAY 3</small><p>My dear sister, the island is quieter than any place I have known, and every day brings a new reason to remain one more.</p><span className="document-signature">Edmund</span></article>
          </div>
          <div className="document-meta"><span>Archive reference</span><strong>MV / 1874 / 04—06</strong><span>Condition</span><strong>Foxed, complete</strong></div>
        </div>
      );
    case "notes":
      return (
        <div className="notes-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <div className="handwritten-note"><p>Ask the keeper about the bell heard after dusk — he says it is not the buoy.</p><span>— E.V., 17 April</span></div>
          <div className="note-entry"><span>18 April</span><p>The tree fern closes its fronds before the rain. See if this holds at the northern ridge.</p></div>
          <div className="note-entry"><span>20 April</span><p>Mrs. H. names the small white flower “the tide’s lantern.” Press one for the collection.</p></div>
          <div className="pressed-leaf" aria-hidden="true"><span>✳</span></div>
          <p className="notes-caption">A pressed bloom, gathered above the eastern shore.</p>
        </div>
      );
    case "map":
      return (
        <div className="map-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <div className="island-map" role="img" aria-label="Hand-drawn chart showing three islands, a marked anchorage, and the Wren's route">
            <div className="map-compass">N<span>✣</span></div>
            <div className="map-land land-one"><span>West Isle</span></div>
            <div className="map-land land-two"><span>Fern Key</span></div>
            <div className="map-land land-three"><span>Outer Rock</span></div>
            <span className="map-marker map-station">⌖</span><span className="map-label label-station">Station</span>
            <span className="map-marker map-anchorage">⚓</span><span className="map-label label-anchorage">Anchorage</span>
            <span className="map-route" />
            <span className="map-scale">0 ───── 5 nautical miles</span>
          </div>
          <p className="map-caption">The Wren’s course is marked in dotted ink; soundings are approximate.</p>
        </div>
      );
    case "references":
      return (
        <div className="references-content">
          <p className="page-eyebrow">{page.eyebrow}</p>
          <h2>{page.title}</h2>
          <OrnamentalRule />
          <p className="references-intro">Works consulted in the preparation of these notes, together with the original papers of the voyage.</p>
          <ol className="reference-list">
            <li><strong>Vale, Edmund.</strong> <em>Journal of the Wren, April—May 1874.</em> Marlowe Archive, manuscript MV/1874.</li>
            <li><strong>Huxley, Thomas H.</strong> <em>On the Distribution of Marine Life.</em> London: Macmillan, 1868.</li>
            <li><strong>Hooker, Joseph D.</strong> <em>Handbook of the New Zealand Flora.</em> London: Reeve, 1867.</li>
            <li><strong>Herschel, John F. W.</strong> <em>A Manual of Scientific Enquiry.</em> London: John Murray, 1859.</li>
            <li><strong>Anonymous.</strong> <em>South Pacific Pilot: Vol. II.</em> Hydrographic Office, 1872.</li>
          </ol>
          <p className="reference-note">Original journals and specimens are held in the Marlowe Natural History Archive.</p>
        </div>
      );
    case "colophon":
      return (
        <div className="colophon-content">
          <OrnamentalRule />
          <h2>{page.title}</h2>
          <p>This volume was gathered from the field journals, specimens, and loose papers of Edmund Vale’s 1874 voyage aboard the schooner <em>Wren</em>.</p>
          <p>Set in the spirit of the natural history books that first carried these observations home.</p>
          <div className="colophon-mark">✳</div>
          <p className="colophon-credit">The Marlowe Natural History Archive<br />A record of places, patiently observed</p>
          <p className="end-mark">❧</p>
        </div>
      );
  }
}

export function BookPageRenderer({ page, onSelectPage }: PageRendererProps) {
  const side = page.number % 2 === 0 ? "left" : "right";
  return <PageFrame page={page} side={side}><PageContent page={page} onSelectPage={onSelectPage} /></PageFrame>;
}