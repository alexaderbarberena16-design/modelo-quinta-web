import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MapPin, Phone, MessageCircle, Menu, X } from "lucide-react";
import jardin from "@/assets/photos/jardin-playa.jpg";
import piscina from "@/assets/photos/piscina-casa.jpg";
import cuarto1 from "@/assets/photos/cuarto-king.jpg";
import cuarto2 from "@/assets/photos/cuarto-doble.jpg";
import sala from "@/assets/photos/sala.jpg";
import terraza from "@/assets/photos/terraza-mecedoras.jpg";

import jardinBancas from "@/assets/photos/jardin-bancas.jpg";
import piscinaPasillo from "@/assets/photos/piscina-pasillo.jpg";
import jardinBancasMadera from "@/assets/photos/jardin-bancas-madera.jpg";
import piscinaEscalera from "@/assets/photos/piscina-escalera.jpg";
import terrazaComedor from "@/assets/photos/terraza-comedor.jpg";
import piscinaJardin from "@/assets/photos/piscina-jardin.jpg";
import piscinaPalmeras from "@/assets/photos/piscina-palmeras.jpg";
import piscinaCamastros from "@/assets/photos/piscina-camastros.jpg";
import comedor from "@/assets/photos/comedor.jpg";
import comedorMesa from "@/assets/photos/comedor-mesa.jpg";
import { MAPS, PHONE, WA, nombreLinea1, nombreLinea2, quintaConfig, seo } from "@/config/quintaConfig";

const GALERIA = [
  { src: piscina, alt: `Piscina y casa de la ${quintaConfig.nombre}` },
  { src: jardin, alt: "Salida a la playa entre palmeras" },
  { src: sala, alt: "Sala con sofás azules" },
  { src: terraza, alt: "Corredor con mecedoras" },
  { src: cuarto2, alt: "Habitación con dos camas" },
  { src: cuarto1, alt: "Habitación principal" },
  { src: piscinaCamastros, alt: "Piscina con camastros" },
  { src: piscinaPalmeras, alt: "Piscina rodeada de palmeras" },
  { src: jardinBancas, alt: "Jardín con bancas y columpio" },
  { src: piscinaEscalera, alt: "Escalera de la piscina" },
  { src: terrazaComedor, alt: "Comedor exterior con sombrilla" },
  { src: comedor, alt: "Comedor interior" },
  { src: comedorMesa, alt: "Comedor con mesa grande" },
  { src: jardinBancasMadera, alt: "Bancas de madera en el jardín" },
  { src: piscinaJardin, alt: "Piscina vista desde el jardín" },
  { src: piscinaPasillo, alt: "Pasillo junto a la piscina" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.ogTitle },
      { property: "og:description", content: seo.ogDescription },
      { property: "og:url", content: `${quintaConfig.sitioUrl}/` },
      { property: "og:image", content: `${quintaConfig.sitioUrl}/og-quinta.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `Piscina y casa de la ${quintaConfig.nombre}` },
      { name: "twitter:image", content: `${quintaConfig.sitioUrl}/og-quinta.jpg` },
    ],
  }),
  component: Index,
});

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${shown ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Index() {
  const [scrollY, setScrollY] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setScrollY(window.scrollY)); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  const solid = scrollY > 60;
  const links = [["La Quinta", "#quinta"], ["Espacios", "#espacios"], ["Galería", "#galeria"], ["Ubicación", "#ubicacion"]];

  return (
    <div className="bg-background text-foreground">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-background/95 text-foreground shadow-sm backdrop-blur" : "bg-transparent text-primary-foreground"}`}>
        <div className="bg-foreground/90 px-6 py-1.5 text-center text-[11px] leading-snug tracking-wide text-primary-foreground">
          {quintaConfig.avisoDemo}
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#inicio" className="font-display text-2xl leading-none tracking-wide">
            {nombreLinea1.toUpperCase()}<br /><span className="text-sm tracking-[0.4em]">{nombreLinea2.toUpperCase()}</span>
          </a>
          <nav className="hidden items-center gap-10 md:flex">
            {links.map(([l, h]) => <a key={h} href={h} className="text-sm tracking-wide opacity-90 transition-opacity hover:opacity-100">{l}</a>)}
            <a href={WA} target="_blank" rel="noreferrer" className={`border px-5 py-2.5 text-sm transition-colors ${solid ? "border-foreground hover:bg-foreground hover:text-background" : "border-primary-foreground hover:bg-primary-foreground hover:text-foreground"}`}>Reservar ahora</a>
          </nav>
          <button className="md:hidden" aria-label="Menú" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <div className="flex flex-col gap-4 bg-background px-6 pb-6 text-foreground md:hidden">
            {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
            <a href={WA} target="_blank" rel="noreferrer" className="border border-foreground px-5 py-2.5 text-center">Reservar ahora</a>
          </div>
        )}
      </header>

      {/* Portada */}
      <section id="inicio" className="relative h-screen min-h-[640px] overflow-hidden">
        <img src={piscina} alt={`Piscina y casa de la ${quintaConfig.nombre}`} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ transform: `translateY(${scrollY * 0.35}px) scale(${1.08 + scrollY * 0.0002})` }} />
        <div className="absolute inset-0 bg-linear-to-t from-foreground/70 via-foreground/20 to-foreground/30" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-24 text-primary-foreground"
          style={{ opacity: Math.max(0, 1 - scrollY / 600), transform: `translateY(${scrollY * -0.15}px)` }}>
          <h1 className="hero-in font-display text-6xl leading-[0.95] md:text-8xl">{nombreLinea1}<br />{nombreLinea2}</h1>
          <p className="hero-in mt-6 max-w-xl text-lg opacity-90 md:text-xl" style={{ animationDelay: "250ms" }}>
            {quintaConfig.eslogan}
          </p>
          <div className="hero-in mt-8 flex flex-wrap items-center gap-6" style={{ animationDelay: "450ms" }}>
            <a href={WA} target="_blank" rel="noreferrer" className="bg-primary-foreground px-6 py-3 text-sm text-foreground transition-transform hover:-translate-y-0.5">Reservar por WhatsApp</a>
            {PHONE && <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4" />{PHONE}</a>}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section id="quinta" className="mx-auto max-w-4xl px-6 py-28 text-center">
        <Reveal><p className="text-xs tracking-[0.35em] text-accent-foreground">BIENVENIDOS</p></Reveal>
        <Reveal delay={100}><h2 className="mt-4 font-display text-4xl md:text-6xl">Siéntete como en casa, frente a la playa</h2></Reveal>
        <Reveal delay={200}><p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          La {quintaConfig.nombre} es un lugar para descansar, compartir y escuchar las olas. Con piscina, terrazas con mecedoras y un jardín de palmeras con salida directa a la playa.
        </p></Reveal>
      </section>

      {/* Espacios */}
      <section id="espacios" className="mx-auto grid max-w-7xl gap-8 px-6 pb-28 md:grid-cols-3">
        {[
          { img: piscina, t: "La Piscina", d: "Rodeada de jardín, sombrillas y camastros para pasar el día al sol." },
          { img: jardin, t: "Frente a la Playa", d: "Jardín de palmeras con salida directa a la playa y su brisa." },
          { img: terraza, t: "La Terraza", d: "Corredores con arcos y mecedoras para las tardes tranquilas." },
        ].map((c, i) => (
          <Reveal key={c.t} delay={i * 150}>
            <article className="group relative aspect-[4/5] overflow-hidden">
              <img src={c.img} alt={c.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/75 via-foreground/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground">
                <h3 className="font-display text-4xl">{c.t}</h3>
                <p className="mt-3 opacity-90">{c.d}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Interiores */}
      <section className="bg-secondary py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <Reveal className="overflow-hidden"><img src={sala} alt="Sala de la quinta" loading="lazy" className="aspect-[4/5] w-full object-cover" /></Reveal>
          <div>
            <Reveal><p className="text-xs tracking-[0.35em] text-accent-foreground">INTERIORES</p></Reveal>
            <Reveal delay={100}><h2 className="mt-4 font-display text-4xl md:text-5xl">Espacios amplios y frescos</h2></Reveal>
            <Reveal delay={200}><p className="mt-6 text-lg leading-relaxed text-muted-foreground">Una sala amplia con puertas de madera y habitaciones cómodas para que todo el grupo descanse después de un día de playa.</p></Reveal>
            <Reveal delay={300}><div className="mt-10 grid grid-cols-2 gap-4">
              <img src={cuarto1} alt="Habitación" loading="lazy" className="aspect-square w-full object-cover" />
              <img src={cuarto2} alt="Habitación con dos camas" loading="lazy" className="aspect-square w-full object-cover" />
            </div></Reveal>
          </div>
        </div>
      </section>

      {/* Galería */}
      <section id="galeria" className="mx-auto max-w-7xl px-6 py-28">
        <Reveal><h2 className="text-center font-display text-4xl md:text-6xl">Galería</h2></Reveal>
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {GALERIA.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 120} className="mb-4 break-inside-avoid overflow-hidden">
              <img src={p.src} alt={p.alt} loading="lazy" className="w-full transition-transform duration-700 hover:scale-105" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Ubicación y contacto */}
      <section id="ubicacion" className="relative overflow-hidden py-32 text-primary-foreground">
        <img src={jardin} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-foreground/65" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <Reveal><h2 className="font-display text-5xl md:text-6xl">Te esperamos</h2></Reveal>
          <Reveal delay={150}><a href={MAPS} target="_blank" rel="noreferrer" className="mt-8 flex items-center justify-center gap-2 text-lg"><MapPin className="h-5 w-5" />{quintaConfig.ubicacion}</a></Reveal>
          {PHONE && <Reveal delay={250}><a href={`tel:${PHONE.replace(/\s/g, "")}`} className="mt-3 flex items-center justify-center gap-2 text-lg"><Phone className="h-5 w-5" />{PHONE}</a></Reveal>}
          <Reveal delay={350}><a href={WA} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-2 bg-primary-foreground px-8 py-4 text-foreground transition-transform hover:-translate-y-0.5"><MessageCircle className="h-5 w-5" />Escríbenos por WhatsApp</a></Reveal>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} {quintaConfig.nombre} · {quintaConfig.ubicacion}</footer>

      <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 rounded-full bg-primary p-4 text-primary-foreground shadow-lg transition-transform hover:scale-110"><MessageCircle className="h-6 w-6" /></a>
    </div>
  );
}