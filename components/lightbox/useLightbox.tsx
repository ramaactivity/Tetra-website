"use client";

/* eslint-disable @next/next/no-img-element */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { PicThumb } from "@/components/Pic";

// Shared fullscreen lightbox used by the homepage Gallery and the /galeri board.
// Behaviour (open bloom, A/B cross-slide, zoom-pan, filmstrip, keyboard nav) is
// moved here verbatim from the two former copies so it stays byte-for-byte the
// same — only the call sites differ.
export type LightboxItem = { src: string; title: string; sub: string };

type Options = {
  /** Fired just before a photo opens (e.g. clear the gallery's hover-slow state). */
  onOpen?: () => void;
};

const isReduced = () =>
  typeof document !== "undefined" &&
  document.documentElement.classList.contains("reduced");

// GSAP (~44 KB gz) is loaded lazily and only off phones: html.reduced never
// animates here, so phones show/hide photos with plain styles instead. `still()`
// also covers a desktop click that lands before the chunk arrives.
let G: typeof import("gsap").gsap | null = null;
const loadGsap = () =>
  import("@/lib/gsap").then((m) => {
    G = m.gsap;
  });
const still = () => isReduced() || !G;

const pad2 = (n: number) => `0${n}`.slice(-2);

export function useLightbox(items: LightboxItem[], opts: Options = {}) {
  // Kept fresh for the imperative nav callbacks without reading the ref during
  // render (callers pass the stable GALLERY constant, so this only ever no-ops).
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    if (!isReduced()) loadGsap();
  }, []);

  const viewerRef = useRef<HTMLDivElement>(null);
  const layerA = useRef<HTMLImageElement>(null);
  const layerB = useRef<HTMLImageElement>(null);
  const activeIsA = useRef(true);
  const busy = useRef(false);
  const zoomed = useRef(false);

  const open = openIdx !== null;
  const current = openIdx !== null ? items[openIdx] : null;
  const counter =
    openIdx !== null ? `${pad2(openIdx + 1)} / ${pad2(items.length)}` : "";

  const activeImg = useCallback(
    () => (activeIsA.current ? layerA.current : layerB.current),
    []
  );
  const backImg = useCallback(
    () => (activeIsA.current ? layerB.current : layerA.current),
    []
  );

  const resetZoom = useCallback(() => {
    zoomed.current = false;
    const v = activeImg();
    if (v) {
      v.classList.remove("zoomed");
      v.style.transformOrigin = "center center";
    }
  }, [activeImg]);

  const slideDist = () =>
    Math.min(180, (typeof window !== "undefined" ? window.innerWidth : 1200) * 0.11);

  // Current index for the imperative nav (state updaters must stay pure: React may run
  // them twice, which used to fire the slide twice and swap the wrong layer mid-tween).
  const idxRef = useRef<number | null>(null);

  // Warm the neighbours so the next slide can start the instant it is asked for.
  const preloadAround = useCallback((i: number) => {
    const list = itemsRef.current;
    for (const j of [i + 1, i - 1]) {
      const g = list[(j + list.length) % list.length];
      if (!g) continue;
      const im = new Image();
      im.src = g.src;
      im.decode?.().catch(() => {});
    }
  }, []);

  // Load + decode the target on the hidden layer FIRST, then swap: sliding a photo that
  // is still loading made it pop in late and change size mid-animation (prints differ
  // in shape: strip, 4R, polaroid). Title and counter switch together with the photo.
  const show = useCallback(
    async (target: number, d: number) => {
      const g = itemsRef.current[target];
      const front = activeImg();
      const back = backImg();
      if (!g || !front || !back) return;
      busy.current = true;
      resetZoom();
      back.src = g.src;
      back.alt = g.title || "";
      back.classList.remove("zoomed");
      back.style.transformOrigin = "center center";
      await back.decode().catch(() => {});
      if (idxRef.current === null) {
        busy.current = false; // closed while loading
        return;
      }
      idxRef.current = target;
      setOpenIdx(target);
      preloadAround(target);
      const swap = () => {
        activeIsA.current = !activeIsA.current;
        busy.current = false;
      };
      if (still()) {
        back.style.transform = "none";
        back.style.opacity = "1";
        front.style.opacity = "0";
        swap();
        return;
      }
      const dist = slideDist();
      G!.set(back, { x: d * dist, opacity: 0, scale: 0.96, zIndex: 3 });
      G!.set(front, { zIndex: 2 });
      G!.to(front, { x: -d * dist * 0.6, opacity: 0, scale: 0.97, duration: 0.5, ease: "power3.inOut" });
      G!.to(back, { x: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.inOut", onComplete: swap });
    },
    [activeImg, backImg, resetZoom, preloadAround]
  );

  const openAt = useCallback(
    (i: number) => {
      const list = itemsRef.current;
      if (i < 0 || !list[i]) return;
      opts.onOpen?.();
      idxRef.current = i;
      setOpenIdx(i);
      preloadAround(i);
      document.body.style.overflow = "hidden";
      document.body.classList.add("lb-open");
      activeIsA.current = true;
      const a = layerA.current;
      const b = layerB.current;
      if (a) {
        a.src = list[i].src;
        a.alt = list[i].title || "";
      }
      if (b) b.style.opacity = "0";
      if (still()) {
        if (a) {
          a.style.opacity = "1";
          a.style.transform = "none";
        }
        if (viewerRef.current) viewerRef.current.style.opacity = "1";
        return;
      }
      requestAnimationFrame(() => {
        if (viewerRef.current) G!.to(viewerRef.current, { opacity: 1, duration: 0.5 });
        if (a)
          G!.fromTo(
            a,
            { scale: 0.86, opacity: 0, y: 26, x: 0 },
            { scale: 1, opacity: 1, y: 0, x: 0, duration: 0.85, ease: "expo.out" }
          );
      });
    },
    [opts, preloadAround]
  );

  const close = useCallback(() => {
    idxRef.current = null;
    resetZoom();
    document.body.style.overflow = "";
    document.body.classList.remove("lb-open");
    if (still() || !viewerRef.current) {
      if (viewerRef.current) viewerRef.current.style.opacity = "";
      setOpenIdx(null);
      return;
    }
    const v = activeImg();
    if (v) G!.to(v, { scale: 0.9, opacity: 0, duration: 0.45, ease: "power2.in" });
    G!.to(viewerRef.current, { opacity: 0, duration: 0.45, onComplete: () => setOpenIdx(null) });
  }, [resetZoom, activeImg]);

  const go = useCallback(
    (d: number) => {
      const i = idxRef.current;
      if (busy.current || i === null) return;
      const len = itemsRef.current.length;
      show((i + d + len) % len, d);
    },
    [show]
  );

  const jump = useCallback(
    (target: number) => {
      const i = idxRef.current;
      if (busy.current || i === null || i === target) return;
      show(target, target > i ? 1 : -1);
    },
    [show]
  );

  const toggleZoom = () => {
    if (still()) return;
    const v = activeImg();
    if (!v) return;
    zoomed.current = !zoomed.current;
    if (zoomed.current) {
      v.classList.add("zoomed");
      G!.to(v, { scale: 1.9, duration: 0.55, ease: "expo.out" });
    } else {
      v.classList.remove("zoomed");
      v.style.transformOrigin = "center center";
      G!.to(v, { scale: 1, duration: 0.45, ease: "power3.out" });
    }
  };

  const onImgMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!zoomed.current) return;
    const v = activeImg();
    if (!v) return;
    const r = v.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    v.style.transformOrigin = `${px}% ${py}%`;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, go]);

  const viewer = (
    <div
      className={`viewer${open ? " open" : ""}`}
      ref={viewerRef}
      aria-hidden={!open}
      onClick={close}
    >
      <div className="vcount">{counter}</div>
      <div
        className="vclose"
        role="button"
        tabIndex={open ? 0 : -1}
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
      >
        Tutup ✕
      </div>
      <button
        className="vnav prev"
        type="button"
        aria-label="Foto sebelumnya"
        tabIndex={open ? 0 : -1}
        onClick={(e) => {
          e.stopPropagation();
          go(-1);
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden focusable="false">
          <path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        className="vnav next"
        type="button"
        aria-label="Foto berikutnya"
        tabIndex={open ? 0 : -1}
        onClick={(e) => {
          e.stopPropagation();
          go(1);
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden focusable="false">
          <path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        className="vstage"
        onClick={(e) => {
          e.stopPropagation();
          toggleZoom();
        }}
        onMouseMove={onImgMove}
      >
        <img className="vimg" ref={layerA} alt="" />
        <img className="vimg vimg-b" ref={layerB} alt="" aria-hidden />
      </div>
      <div className="vmeta">
        <div className="vnm">{current?.title}</div>
        <div className="vfm">{current?.sub}</div>
      </div>
      {/* Filmstrip thumbs render only while open, so they cost nothing on
          initial page load (any device); they reuse the small image variants. */}
      <div className="vfilm" aria-hidden={!open}>
        {open &&
          items.map((g, idx) => (
            <button
              key={g.src}
              className={openIdx === idx ? "on" : undefined}
              tabIndex={0}
              aria-label={g.title}
              onClick={(e) => {
                e.stopPropagation();
                jump(idx);
              }}
            >
              <PicThumb src={g.src} />
            </button>
          ))}
      </div>
    </div>
  );

  const portal = mounted ? createPortal(viewer, document.body) : null;

  return { openAt, portal, isOpen: open };
}
