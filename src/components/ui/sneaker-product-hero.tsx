import { useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import "./sneaker-product-hero.css";

type ProductView = {
  label: string;
  box: readonly [number, number, number, number];
};

export type ProductVariant = {
  id: string;
  name: string;
  shortName: string;
  backdrop: string;
  tint: string;
  description: string;
  contents: readonly string[];
  photo: { src: string; width: number; height: number; alt: string; outline: string };
  views: readonly [ProductView, ...ProductView[]];
};

type ProductHeroProps = {
  title: string;
  variants: readonly [ProductVariant, ...ProductVariant[]];
  enquiryHref: string;
};

// All views share the supplied photo. The viewport frames a detail without resampling it.
function ProductPhoto({ product, view = product.views[0], sheen = false }: {
  product: ProductVariant;
  view?: ProductView;
  sheen?: boolean;
}) {
  const id = useId();
  const [x, y, width, height] = view.box;
  const box = view.box.join(" ");
  return (
    <svg className="snp-photo" viewBox={box} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id}><path d={product.photo.outline} /></clipPath>
        {sheen && <linearGradient id={id + "-light"}>
          <stop offset="32%" stopColor="white" stopOpacity="0" />
          <stop offset="50%" stopColor="white" stopOpacity=".24" />
          <stop offset="68%" stopColor="white" stopOpacity="0" />
        </linearGradient>}
      </defs>
      <svg x={x} y={y} width={width} height={height} viewBox={box} overflow="hidden">
        <g clipPath={`url(#${id})`}>
          <image href={product.photo.src} width={product.photo.width} height={product.photo.height} />
          {sheen && <rect className="snp-sheen" x={x} y={y} width={width} height={height} fill={`url(#${id}-light)`} />}
        </g>
      </svg>
    </svg>
  );
}

export default function ProductHero({ title, variants, enquiryHref }: ProductHeroProps) {
  const [active, setActive] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const product = variants[active];
  const view = product.views[photoIndex] ?? product.views[0];
  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLButtonElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const lensImageRef = useRef<HTMLSpanElement>(null);
  const previousProduct = useRef(0);
  const pressTime = useRef<number | null>(null);
  const usedLens = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const photoAltId = useId();

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const float = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 2.6, ease: "sine.inOut" } });
      float.to(".snp-float", { y: -8 }, 0).to(".snp-floor", { scaleX: .88, opacity: .65 }, 0);
      const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? float.resume() : float.pause());
      observer.observe(stage);
      return () => observer.disconnect();
    }, stage);
    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const tilt = stage.querySelector(".snp-tilt");
      gsap.set(tilt, { transformPerspective: 1100 });
      const rotateY = gsap.quickTo(tilt, "rotationY", { duration: .8, ease: "power3.out" });
      const rotateX = gsap.quickTo(tilt, "rotationX", { duration: .8, ease: "power3.out" });
      const reset = () => { rotateY(0); rotateX(0); };
      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch" || pressTime.current !== null) return;
        const rect = stage.getBoundingClientRect();
        rotateY(((event.clientX - rect.left) / rect.width * 2 - 1) * 12);
        rotateX(((event.clientY - rect.top) / rect.height * 2 - 1) * -7);
      };
      stage.addEventListener("pointermove", move);
      stage.addEventListener("pointerdown", reset);
      stage.addEventListener("pointerleave", reset);
      return () => {
        stage.removeEventListener("pointermove", move);
        stage.removeEventListener("pointerdown", reset);
        stage.removeEventListener("pointerleave", reset);
      };
    }, stage);
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    const prev = previousProduct.current;
    previousProduct.current = active;
    const stage = stageRef.current;
    if (prev === active || !stage) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const objects = stage.querySelectorAll(".snp-object");
      const words = stage.querySelectorAll(".snp-word");
      const swap = gsap.timeline();
      swap.fromTo(objects[prev], { yPercent: 0, rotation: 0, autoAlpha: 1 },
        { yPercent: -130, rotation: -7, autoAlpha: 0, duration: .45, ease: "power2.in" }, 0);
      swap.fromTo(objects[active], { yPercent: 130, rotation: 9, autoAlpha: 0 },
        { yPercent: 0, rotation: 0, autoAlpha: 1, duration: .7, ease: "back.out(1.3)" }, .06);
      swap.fromTo(words[prev], { yPercent: 0, autoAlpha: 1 },
        { yPercent: -70, autoAlpha: 0, duration: .55, ease: "power2.in" }, 0);
      swap.fromTo(words[active], { yPercent: 70, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: .9, ease: "power3.out" }, .1);
      swap.fromTo(".snp-thumbset", { opacity: 0, x: 8 }, { opacity: 1, x: 0, duration: .3 }, .12);
    }, root);
    return () => media.revert();
  }, [active]);

  function openPhoto(index: number, button: HTMLButtonElement) {
    opener.current = button;
    setPhotoIndex(index);
    setZoomed(false);
    dialog.current?.showModal();
  }

  function showView(index: number) {
    setZoomed(false);
    setPhotoIndex((index + product.views.length) % product.views.length);
  }

  function positionLens(event: ReactPointerEvent<HTMLButtonElement>) {
    const lens = lensRef.current;
    const detail = lensImageRef.current;
    const object = event.currentTarget.querySelector<HTMLElement>('.snp-object[data-on="true"]');
    if (pressTime.current === null || !lens || !detail || !object) return;
    const stage = event.currentTarget.getBoundingClientRect();
    const rect = object.getBoundingClientRect();
    const radius = lens.offsetWidth / 2;
    const zoom = 2.2;
    lens.style.transform = `translate(${event.clientX - stage.left - radius}px, ${event.clientY - stage.top - radius}px)`;
    detail.style.width = rect.width * zoom + "px";
    detail.style.height = rect.height * zoom + "px";
    detail.style.transform = `translate(${radius - (event.clientX - rect.left) * zoom}px, ${radius - (event.clientY - rect.top) * zoom}px)`;
  }

  function startLens(event: ReactPointerEvent<HTMLButtonElement>) {
    usedLens.current = false;
    if (event.pointerType === "touch" || event.button !== 0 || !event.isPrimary) return;
    pressTime.current = performance.now();
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.holding = "true";
    positionLens(event);
  }

  function endLens() {
    if (pressTime.current === null) return;
    usedLens.current = performance.now() - pressTime.current >= 220;
    pressTime.current = null;
    if (stageRef.current) delete stageRef.current.dataset.holding;
  }

  return (
    <section className="snp-root" ref={root} aria-labelledby={titleId} style={{ "--snp-tint": product.tint } as CSSProperties}>
      {variants.map((item, index) => (
        <span key={item.id} className="snp-bg" data-on={index === active} style={{ "--t": item.tint } as CSSProperties} aria-hidden="true" />
      ))}
      <div className="snp-body wrap">
        <div className="snp-info">
          <h1 id={titleId} className="snp-eyebrow">{title}</h1>
          <h2 className="snp-title" aria-live="polite" aria-atomic="true">{product.name}</h2>
          <p className="snp-desc">{product.description}</p>
          <div className="snp-thumbs">
            <h3 className="snp-label">Product views</h3>
            <div className="snp-thumbset">
              {product.views.map((item, i) => (
                <button className="snp-thumb" type="button" key={item.label} aria-haspopup="dialog"
                  aria-label={`Enlarge ${item.label.toLowerCase()} photo`} onClick={event => openPhoto(i, event.currentTarget)}>
                  <ProductPhoto product={product} view={item} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button ref={stageRef} type="button" className="snp-stage" aria-haspopup="dialog"
          aria-label={`Enlarge photo of the ${product.name.toLowerCase()}`} aria-describedby={photoAltId}
          onPointerDown={startLens} onPointerMove={positionLens} onPointerUp={endLens} onPointerCancel={endLens}
          onLostPointerCapture={endLens} onClick={event => {
            if (event.detail === 0 || !usedLens.current) openPhoto(0, event.currentTarget);
          }}>
          {variants.map((item, i) => (
            <span key={item.id} className="snp-word" data-on={i === active} aria-hidden="true">{item.backdrop}</span>
          ))}
          <span className="snp-floor" aria-hidden="true" />
          <span className="snp-reflect" aria-hidden="true"><ProductPhoto product={product} /></span>
          <span className="snp-float"><span className="snp-tilt">
            {variants.map((item, i) => (
              <span key={item.id} className="snp-object" data-on={i === active}><ProductPhoto product={item} sheen /></span>
            ))}
          </span></span>
          <span ref={lensRef} className="snp-loupe" aria-hidden="true"><span ref={lensImageRef}><ProductPhoto product={product} /></span></span>
          <span className="snp-hint" aria-hidden="true"><ZoomIn size={16} /><span className="snp-fine">Hold to magnify</span><span className="snp-touch">Tap to enlarge</span></span>
        </button>
        <span id={photoAltId} className="sr-only">{product.photo.alt}</span>

        <aside className="snp-options" aria-label="Accessory kit options">
          <h3 className="snp-label">Choose your kit</h3>
          <div className="snp-swatches" role="group" aria-label="Choose your kit">
            {variants.map((item, i) => (
              <button type="button" key={item.id} className="snp-swatch" aria-pressed={active === i}
                onClick={() => { setActive(i); setPhotoIndex(0); setZoomed(false); }}>
                <span className="snp-chip"><ProductPhoto product={item} /></span>
                {item.shortName}
                {active === i && <Check size={16} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <h3 className="snp-label">Inside the kit</h3>
          <ul className="snp-contents">{product.contents.map(line => <li key={line}>{line}</li>)}</ul>
          <a className="snp-cta" href={enquiryHref}>Ask about a kit <ArrowUpRight size={19} aria-hidden="true" /></a>
        </aside>
      </div>

      <dialog ref={dialog} className="snp-viewer" aria-label={`${product.name} photos`}
        onClose={() => opener.current?.focus({ preventScroll: true })}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          showView(photoIndex + (event.key === "ArrowLeft" ? -1 : 1));
        }}>
        <div className="snp-box">
          <div className="snp-vbar">
            <div aria-live="polite"><strong>{view.label}</strong><span>{product.name} · {photoIndex + 1} / {product.views.length}</span></div>
            <button type="button" className="snp-vbtn" aria-label="Close photos" autoFocus onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          <div className="snp-frame">
            <button type="button" key={view.label} className="snp-zoom" aria-label={zoomed ? "Zoom out" : "Zoom in"}
              aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}
              onPointerMove={event => {
                const rect = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--origin", `${(event.clientX - rect.left) / rect.width * 100}% ${(event.clientY - rect.top) / rect.height * 100}%`);
              }}>
              <ProductPhoto product={product} view={view} />
              <span className="snp-zoom-icon" aria-hidden="true">{zoomed ? <ZoomOut size={18} /> : <Maximize2 size={18} />}</span>
            </button>
            <button type="button" className="snp-vbtn snp-prev" aria-label="Previous photo" onClick={() => showView(photoIndex - 1)}><ChevronLeft size={21} /></button>
            <button type="button" className="snp-vbtn snp-next" aria-label="Next photo" onClick={() => showView(photoIndex + 1)}><ChevronRight size={21} /></button>
          </div>
          <div className="snp-rail" role="group" aria-label="Photo views">
            {product.views.map((item, i) => (
              <button type="button" key={item.label} aria-label={`Show ${item.label.toLowerCase()}`} aria-pressed={i === photoIndex} onClick={() => showView(i)}>
                <ProductPhoto product={product} view={item} />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
}
