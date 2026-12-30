import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Presentation,
} from "lucide-react";
import { cn } from "@/lib/utils";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

if (typeof window !== "undefined") {
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
}

interface ProjectPdfDeckProps {
  pdfUrl: string;
  projectName: string;
}

type ViewMode = "slide" | "grid";

export function ProjectPdfDeck({ pdfUrl, projectName }: ProjectPdfDeckProps) {
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>("slide");
  const [loadError, setLoadError] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(900);
  const [pageAspectRatio, setPageAspectRatio] = useState<number | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [prevPdfUrl, setPrevPdfUrl] = useState(pdfUrl);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  if (prevPdfUrl !== pdfUrl) {
    setPrevPdfUrl(pdfUrl);
    setNumPages(0);
    setCurrentPage(1);
    setLoadError(false);
    setPageAspectRatio(null);
  }

  useEffect(() => {
    const updateHeight = () => {
      setViewportHeight(window.innerHeight);
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      const next = Math.floor(el.clientWidth);
      if (next > 0) setContainerWidth(next);
    };

    measure();
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.floor(entry.contentRect.width);
        if (w > 0) setContainerWidth(w);
      }
    });
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [loadError]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      setViewportHeight(window.innerHeight);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    if (viewMode !== "slide" || numPages <= 1) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        setCurrentPage((prev) => Math.min(numPages, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentPage((prev) => Math.max(1, prev - 1));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, numPages]);

  const toggleFullscreen = async () => {
    if (!rootRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await rootRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen request error:", err);
    }
  };

  const onDocumentLoadSuccess = useCallback(({ numPages: n }: { numPages: number }) => {
    setNumPages(n);
    setCurrentPage(1);
    setLoadError(false);
  }, []);

  const onDocumentLoadError = useCallback(
    (error: Error) => {
      console.error("Failed to load portfolio PDF:", pdfUrl, error);
      setLoadError(true);
    },
    [pdfUrl],
  );

  const effectiveContainerWidth = containerWidth > 0 ? containerWidth : 1200;
  const maxSlideHeight = isFullscreen
    ? Math.max(280, viewportHeight - 156)
    : Math.max(280, viewportHeight - 312);
  const aspect = pageAspectRatio ?? 1.45;
  const fittedSlideWidth = Math.max(
    240,
    Math.min(effectiveContainerWidth, Math.floor(maxSlideHeight * aspect)),
  );
  const slideStageHeight = Math.min(
    maxSlideHeight,
    Math.round(fittedSlideWidth / aspect),
  );
  const gridWidth =
    containerWidth >= 1024
      ? Math.max(280, Math.floor((containerWidth - 16) / 2))
      : effectiveContainerWidth;

  if (loadError) {
    return (
      <div className="flex w-full flex-col items-center justify-center border border-[#05121F]/14 bg-[#F0F0F0]/50 px-6 py-16 text-center">
        <FileText className="mb-3 h-8 w-8 text-[#05121F]/45" />
        <p className="text-sm font-medium text-[#05121F]/72">
          Portfolio PDF could not be loaded in-browser.
        </p>
        <button
          type="button"
          onClick={() => {
            setLoadError(false);
            setRetryKey((k) => k + 1);
          }}
          className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#004CE0] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#111B4B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
        >
          <span>Try Again</span>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={cn(
        "w-full",
        isFullscreen &&
          (viewMode === "slide"
            ? "flex h-screen flex-col justify-center overflow-hidden bg-[#F0F0F0] p-3 text-[#05121F] sm:p-5"
            : "h-screen overflow-y-auto bg-[#F0F0F0] p-4 text-[#05121F] sm:p-8"),
      )}
    >
      {/* Top Architectural Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#05121F]/14 bg-[#F0F0F0]/60 px-3 py-1.5 sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <FileText
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#004CE0]"
          />
          <span className="truncate font-display text-xs font-bold uppercase tracking-[0.12em] text-[#05121F]">
            {projectName}
          </span>
          {numPages > 0 && (
            <span className="shrink-0 border-l border-[#05121F]/16 pl-3 font-display text-xs font-semibold tabular-nums text-[#05121F]/62">
              {String(viewMode === "slide" ? currentPage : numPages).padStart(2, "0")} /{" "}
              {String(numPages).padStart(2, "0")}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Toggle */}
          <div
            role="group"
            aria-label="PDF view mode"
            className="inline-flex border border-[#05121F]/16 bg-white"
          >
            <button
              type="button"
              aria-pressed={viewMode === "slide"}
              onClick={() => setViewMode("slide")}
              className={cn(
                "inline-flex min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation items-center gap-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.09em] transition-colors duration-150 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0]",
                viewMode === "slide"
                  ? "bg-[#004CE0] text-white"
                  : "text-[#05121F]/70 hover:bg-[#E8EDFF] hover:text-[#004CE0]",
              )}
            >
              <Presentation aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Slide</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className={cn(
                "inline-flex min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation items-center gap-1.5 border-l border-[#05121F]/14 px-3 text-[11px] font-semibold uppercase tracking-[0.09em] transition-colors duration-150 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#004CE0]",
                viewMode === "grid"
                  ? "bg-[#004CE0] text-white"
                  : "text-[#05121F]/70 hover:bg-[#E8EDFF] hover:text-[#004CE0]",
              )}
            >
              <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5" />
              <span>All Pages</span>
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer touch-manipulation items-center justify-center gap-1.5 border border-[#05121F]/16 bg-white px-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#05121F]/80 transition-colors duration-150 hover:border-[#004CE0] hover:text-[#004CE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Exit</span>
              </>
            ) : (
              <>
                <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Measured Stage */}
      <div ref={stageRef} className="w-full">
        <Document
          key={`${pdfUrl}-${retryKey}`}
          file={pdfUrl}
          suspense={false}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          loading={
            <div
              className="flex w-full flex-col items-center justify-center gap-3 border-x border-b border-[#05121F]/14 bg-white"
              style={{ height: `${slideStageHeight}px` }}
            >
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#004CE0] border-t-transparent" />
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#05121F]/55">
                Loading {projectName}
              </span>
            </div>
          }
        >
          {viewMode === "slide" && numPages > 0 && (
            <>
              <div
                className="flex w-full items-center justify-center overflow-hidden border-x border-b border-[#05121F]/14 bg-[#F5F5F7]"
                style={{ minHeight: `${slideStageHeight}px` }}
              >
                <Page
                  pageNumber={currentPage}
                  width={fittedSlideWidth}
                  renderAnnotationLayer={false}
                  renderTextLayer={false}
                  onLoadSuccess={(page) => {
                    if (page.originalWidth > 0 && page.originalHeight > 0) {
                      setPageAspectRatio(page.originalWidth / page.originalHeight);
                    }
                  }}
                  className="flex justify-center [&_.react-pdf__Page__canvas]:block [&_.react-pdf__Page__canvas]:!h-auto [&_.react-pdf__Page__canvas]:!max-w-full"
                  loading={
                    <div
                      className="flex w-full items-center justify-center bg-[#F5F5F7]"
                      style={{ height: `${slideStageHeight}px` }}
                    >
                      <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#004CE0] border-t-transparent" />
                    </div>
                  }
                />
              </div>

              {/* Bottom Slide Navigation Strip */}
              <div className="flex items-center justify-between gap-2 border-x border-b border-[#05121F]/14 bg-[#F0F0F0]/55 px-3 py-1.5 sm:gap-3 sm:px-4">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer touch-manipulation items-center gap-1.5 border border-[#05121F]/16 bg-white px-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#05121F] transition-colors duration-150 hover:border-[#004CE0] hover:text-[#004CE0] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                <div className="flex min-w-0 flex-1 items-center justify-start gap-1 overflow-x-auto sm:justify-center">
                  {Array.from({ length: numPages }, (_, i) => {
                    const pageNum = i + 1;
                    const isActive = pageNum === currentPage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        aria-label={`Page ${pageNum}`}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setCurrentPage(pageNum)}
                        className={cn(
                          "inline-flex h-11 min-w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center border font-display text-[11px] font-bold tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0] sm:h-9 sm:min-w-9",
                          isActive
                            ? "border-[#004CE0] bg-[#004CE0] text-white"
                            : "border-[#05121F]/14 bg-white text-[#05121F]/68 hover:border-[#004CE0] hover:text-[#004CE0]",
                        )}
                      >
                        {String(pageNum).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={currentPage >= numPages}
                  onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer touch-manipulation items-center gap-1.5 border border-[#05121F]/16 bg-white px-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#05121F] transition-colors duration-150 hover:border-[#004CE0] hover:text-[#004CE0] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004CE0]"
                >
                  <span>Next</span>
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </>
          )}

          {viewMode === "grid" && numPages > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {Array.from({ length: numPages }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <div
                    key={pageNum}
                    className="relative overflow-hidden border border-[#05121F]/14 bg-white"
                  >
                    <span className="absolute right-3 top-3 z-10 border border-[#05121F]/14 bg-white/95 px-2 py-0.5 font-display text-[10px] font-bold tabular-nums tracking-[0.12em] text-[#05121F]">
                      {String(pageNum).padStart(2, "0")} / {String(numPages).padStart(2, "0")}
                    </span>
                    <Page
                      pageNumber={pageNum}
                      width={gridWidth}
                      renderAnnotationLayer={false}
                      renderTextLayer={false}
                      className="flex w-full justify-center [&_.react-pdf__Page]:!h-auto [&_.react-pdf__Page]:!min-h-0 [&_.react-pdf__Page]:!w-full [&_.react-pdf__Page]:!max-w-full [&_.react-pdf__Page]:!min-w-0 [&_.react-pdf__Page__canvas]:block [&_.react-pdf__Page__canvas]:!h-auto [&_.react-pdf__Page__canvas]:!w-full [&_.react-pdf__Page__canvas]:!max-w-full"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </Document>
      </div>
    </div>
  );
}
