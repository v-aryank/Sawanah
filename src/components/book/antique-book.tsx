import { useCallback, useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Expand,
  List,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Settings2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookPageRenderer } from "@/components/book/page-renderer";
import { bookPages, bookTitle, bookSubtitle, bookCollection } from "@/lib/book-data";
import islandEngraving from "@/assets/field-atlas-engraving.jpg";

function useSmallScreen() {
  const [smallScreen, setSmallScreen] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const update = () => setSmallScreen(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return smallScreen;
}

export function AntiqueBook() {
  const isMobile = useSmallScreen();
  const [isOpen, setIsOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [contentsOpen, setContentsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [magnifierOn, setMagnifierOn] = useState(false);
  const [lensPosition, setLensPosition] = useState({ x: 50, y: 50 });
  const [pageInput, setPageInput] = useState("1");
  const spreadRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const step = isMobile ? 1 : 2;
  const maxStart = isMobile ? bookPages.length - 1 : bookPages.length - 2;
  const visiblePages = bookPages.slice(pageIndex, pageIndex + step);
  const activePage = bookPages[pageIndex];
  const currentSpread = isMobile
    ? `${pageIndex + 1} / ${bookPages.length}`
    : `${pageIndex + 1}–${Math.min(pageIndex + 2, bookPages.length)} / ${bookPages.length}`;
  const chapterProgress = ((pageIndex + 1) / bookPages.length) * 100;

  useEffect(() => setPageInput(String(pageIndex + 1)), [pageIndex]);

  useEffect(() => {
    if (!magnifierOn || !spreadRef.current || !lensRef.current) return;
    const spread = spreadRef.current;
    const lens = lensRef.current;
    const clone = spread.cloneNode(true) as HTMLDivElement;
    clone.querySelectorAll("button").forEach((button) => button.remove());
    clone.classList.add("lens-copy");
    clone.style.width = `${spread.clientWidth}px`;
    clone.style.height = `${spread.clientHeight}px`;
    lens.replaceChildren(clone);
    return () => lens.replaceChildren();
  }, [magnifierOn, pageIndex, isMobile]);

  const playTurnSound = useCallback(() => {
    if (!soundOn) return;
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(260, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(120, context.currentTime + 0.13);
    gain.gain.setValueAtTime(0.045, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.14);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.15);
    oscillator.onended = () => void context.close();
  }, [soundOn]);

  const goToPage = (number: number) => {
    const index = Math.max(0, Math.min(bookPages.length - 1, number - 1));
    setPageIndex(isMobile ? index : Math.min(maxStart, Math.floor(index / 2) * 2));
    setIsOpen(true);
    setContentsOpen(false);
    playTurnSound();
  };

  const turnPage = useCallback(
    (direction: -1 | 1) => {
      setPageIndex((current) => Math.max(0, Math.min(maxStart, current + direction * step)));
      playTurnSound();
    },
    [maxStart, playTurnSound, step],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setContentsOpen(false);
        setSettingsOpen(false);
      }
      if (!isOpen || contentsOpen) return;
      if (event.key === "ArrowRight") turnPage(1);
      if (event.key === "ArrowLeft") turnPage(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, contentsOpen, turnPage]);

  const handleLensMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!magnifierOn || !spreadRef.current || !lensRef.current) return;
    const bounds = spreadRef.current.getBoundingClientRect();
    const lensSize = lensRef.current.offsetWidth;
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    setLensPosition({ x: (x / bounds.width) * 100, y: (y / bounds.height) * 100 });
    const clone = lensRef.current.firstElementChild as HTMLElement | null;
    if (clone) {
      const scale = 2.1;
      clone.style.transform = `translate(${lensSize / 2 - x * scale}px, ${lensSize / 2 - y * scale}px) scale(${scale})`;
    }
  };

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  };

  const submitPage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = Number(pageInput);
    if (Number.isFinite(parsed)) goToPage(parsed);
  };

  return (
    <main className="archive-shell">
      <header className="archive-header">
        <div className="archive-brand">
          <div className="archive-seal" aria-hidden="true">
            ✳
          </div>
          <div>
            <p className="archive-name">Sawanah</p>
            <p className="archive-series">COLLECTED FIELD JOURNALS · VOL. VII</p>
          </div>
        </div>
        <div className="archive-topline">
          <span>AN ACCOUNT OF DISTANT SHORES</span>
          <span>1874 · SOUTHERN OCEAN</span>
        </div>
        <Button
          className="header-contents"
          variant="ghost"
          size="sm"
          onClick={() => {
            setContentsOpen(true);
            setIsOpen(true);
          }}
          aria-label="Open table of contents"
          title="Table of contents"
        >
          <List />
          <span>Contents</span>
        </Button>
      </header>

      <section className="reader-stage" aria-label="Interactive antique book">
        <div className={`book-wrap ${isOpen ? "is-open" : "is-closed"}`}>
          {!isOpen ? (
            <button
              className="closed-book"
              onClick={() => setIsOpen(true)}
              aria-label="Open Sawanah"
            >
              <div className="cover-pages" />
              <div className="book-cover">
                <div className="cover-border">
                  <span className="cover-star">✳</span>
                  <span className="cover-label">M A R L O W E · A R C H I V E</span>
                  <h1>{bookTitle}</h1>
                  <span className="cover-divider">✦ ❧ ✦</span>
                  <p>{bookSubtitle}</p>
                  <div className="cover-engraving">
                    <img
                      src={islandEngraving}
                      alt="Antique island engraving"
                      width={1024}
                      height={1400}
                    />
                  </div>
                  <span className="cover-author">E D M U N D &nbsp; V A L E</span>
                  <span className="cover-year">LONDON · 1874</span>
                </div>
              </div>
              <span className="open-book-prompt">
                <BookOpen size={15} /> Open the volume
              </span>
            </button>
          ) : (
            <div
              className={`open-book ${isMobile ? "mobile-book" : ""}`}
              style={{ "--book-scale": zoom } as React.CSSProperties}
            >
              <div className="book-spine-shadow" aria-hidden="true" />
              <div
                className={`book-spread ${magnifierOn ? "magnifier-active" : ""}`}
                ref={spreadRef}
                onPointerMove={handleLensMove}
                onTouchStart={(event) => {
                  (event.currentTarget as HTMLDivElement).dataset["touchX"] = String(
                    event.touches[0]?.clientX ?? 0,
                  );
                }}
                onTouchEnd={(event) => {
                  const startX = Number(
                    (event.currentTarget as HTMLDivElement).dataset["touchX"] ?? 0,
                  );
                  const endX = event.changedTouches[0]?.clientX ?? startX;
                  if (Math.abs(startX - endX) > 45) turnPage(startX > endX ? 1 : -1);
                }}
              >
                {visiblePages.map((page, index) => (
                  <div
                    className="page-turn-shell"
                    key={page.id}
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <BookPageRenderer page={page} onSelectPage={goToPage} />
                  </div>
                ))}
                {magnifierOn && (
                  <div
                    className="magnifier-lens"
                    ref={lensRef}
                    style={{ left: `${lensPosition.x}%`, top: `${lensPosition.y}%` }}
                    aria-label="Magnifying glass follows the pointer"
                  >
                    <span className="lens-handle" />
                  </div>
                )}
                <button
                  className="page-corner page-corner-prev"
                  onClick={() => turnPage(-1)}
                  disabled={pageIndex === 0}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  className="page-corner page-corner-next"
                  onClick={() => turnPage(1)}
                  disabled={pageIndex >= maxStart}
                  aria-label="Next page"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
              <div className="book-bottom-edge" aria-hidden="true" />
            </div>
          )}
        </div>
        {isOpen && (
          <p className="active-chapter">
            {activePage?.chapter} <span>·</span> {activePage?.title}
          </p>
        )}
      </section>

      <footer className="reader-controls">
        <div className="reader-control-group nav-control-group">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => turnPage(-1)}
            disabled={!isOpen || pageIndex === 0}
            aria-label="Previous page"
            title="Previous page"
          >
            <ChevronLeft />
          </Button>
          <form className="page-indicator" onSubmit={submitPage} aria-label="Go to page">
            <input
              aria-label="Page number"
              value={pageInput}
              onChange={(event) => setPageInput(event.target.value)}
              onFocus={(event) => event.currentTarget.select()}
              inputMode="numeric"
            />
            <span>/ {bookPages.length}</span>
          </form>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => turnPage(1)}
            disabled={!isOpen || pageIndex >= maxStart}
            aria-label="Next page"
            title="Next page"
          >
            <ChevronRight />
          </Button>
        </div>
        <div
          className="reader-progress"
          aria-label={`Reading progress ${Math.round(chapterProgress)} percent`}
        >
          <div className="progress-track">
            <span style={{ width: `${chapterProgress}%` }} />
          </div>
          <span className="progress-copy">{isOpen ? currentSpread : "16 pages · 4 chapters"}</span>
        </div>
        <div className="reader-control-group tools-control-group">
          <Button
            variant={magnifierOn ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setMagnifierOn((value) => !value)}
            disabled={!isOpen}
            aria-label={magnifierOn ? "Turn off magnifier" : "Turn on magnifier"}
            title="Magnifier"
          >
            <Search />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setZoom((value) => Math.max(0.85, Math.round((value - 0.1) * 10) / 10))}
            disabled={!isOpen || zoom <= 0.85}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <Minus />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setZoom((value) => Math.min(1.2, Math.round((value + 0.1) * 10) / 10))}
            disabled={!isOpen || zoom >= 1.2}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <Plus />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setZoom(1)}
            disabled={!isOpen || zoom === 1}
            aria-label="Reset zoom"
            title="Reset zoom"
          >
            <RotateCcw />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => void toggleFullscreen()}
            aria-label="Toggle fullscreen"
            title="Fullscreen"
          >
            <Expand />
          </Button>
          <div className="settings-anchor">
            <Button
              variant={settingsOpen ? "secondary" : "ghost"}
              size="icon"
              onClick={() => setSettingsOpen((value) => !value)}
              aria-label="Reading settings"
              aria-expanded={settingsOpen}
              title="Settings"
            >
              <Settings2 />
            </Button>
            {settingsOpen && (
              <div className="settings-popover">
                <p>Reading settings</p>
                <button onClick={() => setSoundOn((value) => !value)}>
                  {soundOn ? <Volume2 /> : <VolumeX />}
                  <span>Page-turn sound</span>
                  <i className={soundOn ? "toggle-dot is-on" : "toggle-dot"} />
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setPageIndex(0);
                    setSettingsOpen(false);
                    setMagnifierOn(false);
                  }}
                >
                  <X />
                  <span>Close the book</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>

      <div className="archive-footer">
        <span>THE MARLOWE COLLECTION</span>
        <span>
          EDITION No. 07 <i>✳</i> PRESERVED IN PRINT & MEMORY
        </span>
        <span>EST. 1842</span>
      </div>

      {contentsOpen && (
        <div
          className="contents-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setContentsOpen(false);
          }}
        >
          <aside
            className="contents-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            <div className="drawer-header">
              <div>
                <span>THE MARLOWE ARCHIVE</span>
                <h2 id="drawer-title">In this volume</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setContentsOpen(false)}
                aria-label="Close table of contents"
              >
                <X />
              </Button>
            </div>
            <p className="drawer-book-title">
              {bookTitle}
              <span>{bookSubtitle}</span>
            </p>
            <nav className="drawer-chapters" aria-label="Book contents">
              {bookPages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => goToPage(page.number)}
                  className={page.number - 1 === pageIndex ? "is-current" : ""}
                >
                  <span className="drawer-page-number">{String(page.number).padStart(2, "0")}</span>
                  <span className="drawer-page-text">
                    <strong>{page.title}</strong>
                    <small>{page.chapter}</small>
                  </span>
                  <ChevronRight size={15} />
                </button>
              ))}
            </nav>
            <div className="drawer-footnote">{bookCollection}</div>
          </aside>
        </div>
      )}
    </main>
  );
}
