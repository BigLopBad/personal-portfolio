import { useMemo, useState } from "react";
import PageHeader from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import QuoteCard from "../../components/ui/QuoteCard";
import AsciiField from "../../components/art/AsciiField";
import Stamp from "../../components/ui/Stamp";
import Marquee from "../../components/ui/Marquee";
import {
  archiveEntries,
  archiveFilters,
  type ArchiveEntry,
} from "../../data/archive";
import collageImg from "../../assets/images/collage-correspondence.webp";
import globeImg from "../../assets/images/hand-globe.webp";
import "../../styles/archive.css";

const IMAGES: Record<string, string> = {
  collage: collageImg,
  globe: globeImg,
};

function EntryCard({ entry, i }: { entry: ArchiveEntry; i: number }) {
  const spanClass =
    entry.span === "wide" ? "span-wide" : entry.span === "tall" ? "span-tall" : "";

  return (
    <Reveal
      className={`arc-card arc-card--${entry.kind} ${spanClass}`}
      delay={(i % 4) * 0.07}
    >
      <span className="arc-card__cat mono">{entry.catalog}</span>

      {entry.kind === "fragment" && (
        <QuoteCard
          fa={entry.fa}
          en={entry.en ?? ""}
          attribution={entry.attribution}
          rotate={0}
          tape={false}
          className="arc-quote"
        />
      )}

      {entry.kind === "plate" && entry.image && (
        <figure className="arc-plate">
          <img src={IMAGES[entry.image]} alt={entry.title} loading="lazy" />
          <figcaption className="mono">{entry.imageCaption}</figcaption>
        </figure>
      )}

      {entry.kind === "terminal" && (
        <div className="arc-terminal">
          <AsciiField
            mode={entry.ascii ?? "field"}
            cols={56}
            rows={entry.span === "tall" ? 30 : 18}
            label={entry.title}
          />
          <p className="arc-note mono">{entry.note}</p>
        </div>
      )}

      {entry.kind === "note" && (
        <div className="arc-note-card paper">
          <span className="tape tape--tl" aria-hidden="true" />
          <h3 className="arc-note-card__title">{entry.title}</h3>
          <p>{entry.note}</p>
        </div>
      )}

      {entry.kind !== "note" && (
        <h3 className="arc-card__title">{entry.title}</h3>
      )}
    </Reveal>
  );
}

export default function Archive() {
  const [filter, setFilter] = useState<"all" | ArchiveEntry["kind"]>("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? archiveEntries
        : archiveEntries.filter((e) => e.kind === filter),
    [filter]
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: archiveEntries.length };
    for (const e of archiveEntries) c[e.kind] = (c[e.kind] ?? 0) + 1;
    return c;
  }, []);

  return (
    <div className="archive-page page-enter">
      <PageHeader
        index="05"
        eyebrow="The collection"
        title="The"
        titleAccent="Archive"
        intro="A curated drawer of fragments, plates, and terminal exhibits — literary scraps, torn correspondence, and characters that refuse to sit still. Not a blog. A cabinet."
        meta={`${archiveEntries.length} entries · ongoing`}
      >
        <Stamp
          text="CURATED · NOT SCHEDULED · "
          center="✳"
          className="page-header-stamp"
        />
      </PageHeader>

      {/* — collage introduction — */}
      <section className="container arc-intro">
        <Reveal variant="mask">
          <figure className="arc-hero-plate">
            <img
              src={collageImg}
              alt="Mixed-media collage of torn handwritten letters, gold leaf, glass and a dried poppy"
            />
            <figcaption className="mono">
              <span className="specimen__cat">ARC-000</span>
              Opening plate — correspondence, torn and re-assembled.
              <span className="arc-hero-fig">FIG. A</span>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* — filters — */}
      <section className="container arc-filters" aria-label="Filter entries">
        <span className="label arc-filters__label">
          <span className="idx">⚙</span> Filter
        </span>
        <div className="arc-chips">
          {archiveFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`arc-chip ${filter === f.id ? "active" : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span className="arc-chip__n">{counts[f.id] ?? 0}</span>
            </button>
          ))}
        </div>
      </section>

      {/* — the wall — */}
      <section className="container arc-wall" key={filter}>
        {visible.map((entry, i) => (
          <EntryCard key={entry.id} entry={entry} i={i} />
        ))}
      </section>

      <div style={{ marginTop: "clamp(50px, 7vw, 90px)" }}>
        <Marquee
          items={[
            "Fragments · Plates · Terminal · Notes",
            "The drawer is never finished",
            "ARC — personal collection",
          ]}
          duration={54}
          separator="◆"
        />
      </div>

      <section className="section container arc-outro">
        <Reveal>
          <p className="arc-outro__text display">
            More entries are being pressed between these pages —
            <em> check back when the ink dries.</em>
          </p>
        </Reveal>
      </section>
    </div>
  );
}
