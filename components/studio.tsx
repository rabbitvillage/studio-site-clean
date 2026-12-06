"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { MeshGradient } from "@paper-design/shaders-react";
import { Globe2, Menu, X, Layers3, Workflow, BookOpen, Check, Copy, MessageCircle, MonitorSmartphone, MousePointer2, Plus, Minus, Code2, PenTool, Badge as SealShape, Sparkles } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { makeI18n, locales, languageNames, htmlLanguages, isLocale, type Locale, type Copy as SiteCopy } from "@/lib/i18n";
import { extras } from "@/lib/extra-copy";
import { siteOrigin } from "@/lib/site";

const images = ["/work/sample-stay.svg", "", "/work/sample-art.svg"];
const projectIds = ["seaside-stay", "private-reading-room", "luma-garden"];
const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={`motion-reveal ${className}`} initial={reduced ? false : { opacity: 0, y: 52, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.85, delay, ease }}>{children}</motion.div>;
}

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 140, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 140, damping: 20 });
  return <motion.div className={className} style={{ rotateX, rotateY, transformPerspective: 1200 }} onPointerMove={event => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateX.set((0.5 - (event.clientY - rect.top) / rect.height) * 13);
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 13);
  }} onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>{children}</motion.div>;
}

export default function Studio({ initialLocale }: { initialLocale: Locale }) {
  const [instance] = useState(() => makeI18n(initialLocale));
  return <I18nextProvider i18n={instance}><StudioContent /></I18nextProvider>;
}

function StudioContent() {
  const { t, i18n } = useTranslation();
  const locale = (isLocale(i18n.language) ? i18n.language : "zh-TW") as Locale;
  const copy = (key: keyof SiteCopy) => t(key, { returnObjects: true }) as never;
  const hero = copy("hero") as SiteCopy["hero"];
  const services = copy("services") as SiteCopy["services"];
  const work = copy("work") as SiteCopy["work"];
  const team = copy("team") as SiteCopy["team"];
  const process = copy("process") as SiteCopy["process"];
  const faq = copy("faq") as SiteCopy["faq"];
  const contact = copy("contact") as SiteCopy["contact"];
  const e = extras[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [business, setBusiness] = useState("");
  const [need, setNeed] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">("idle");
  const [fallback, setFallback] = useState("");
  const [fontSize, setFontSize] = useState(18);
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const focusContactRef = useRef(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroScroll, [0, 1], [0, 140]);
  const heroRotate = useTransform(heroScroll, [0, 1], [-3, 8]);

  useEffect(() => {
    function restore() {
      const language = window.location.pathname.split("/")[1];
      if (!isLocale(language) || !new RegExp(`^/${language}/?$`).test(window.location.pathname)) return;
      void i18n.changeLanguage(language);
      const index = projectIds.indexOf(new URLSearchParams(window.location.search).get("project") ?? "");
      setSelected(index < 0 ? null : index);
    }
    restore();
    window.addEventListener("rabbit-studio:navigate", restore);
    return () => window.removeEventListener("rabbit-studio:navigate", restore);
  }, [i18n]);

  useEffect(() => {
    document.documentElement.lang = htmlLanguages[locale];
    document.title = t("metadata.title");
    const canonical = `${siteOrigin}/${locale}/`;
    document.querySelector("link[rel='canonical']")?.setAttribute("href", canonical);
    document.querySelector("meta[property='og:url']")?.setAttribute("content", canonical);
    for (const [selector, value] of [["meta[name='description']", t("metadata.description")], ["meta[property='og:title']", t("metadata.socialTitle")], ["meta[property='og:description']", t("metadata.socialDescription")], ["meta[property='og:locale']", locale === "en" ? "en_US" : locale === "ja" ? "ja_JP" : locale.replace("-", "_")]]) {
      document.querySelector(selector)?.setAttribute("content", value);
    }
    try { localStorage.setItem("rabbit-studio-language", locale); } catch { /* Browsing remains usable without storage. */ }
  }, [locale, t]);

  function changeLanguage(value: string) {
    if (!isLocale(value)) return;
    window.history.pushState(null, "", `/${value}/${window.location.search}${window.location.hash}`);
    void i18n.changeLanguage(value);
  }

  function openProject(index: number) {
    triggerRef.current = document.activeElement as HTMLElement;
    setSelected(index);
    const url = new URL(window.location.href);
    url.searchParams.set("project", projectIds[index]);
    // The selected case is shareable without adding empty back-button stops.
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  function closeProject() {
    setSelected(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  function discussProject() {
    focusContactRef.current = true;
    closeProject();
    requestAnimationFrame(() => document.getElementById("contact")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" }));
  }

  async function copyBrief() {
    const fields = contact.templateFields;
    const text = `${fields[0]}: ${business.trim()}\n${fields[1]}: ${need.trim()}\n${fields.slice(2).map(field => `${field}: `).join("\n")}`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        await Promise.race([navigator.clipboard.writeText(text), new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error("Clipboard timeout")), 1800); })]);
      } finally { if (timer) clearTimeout(timer); }
      setFeedback("copied"); setFallback("");
    } catch { setFeedback("failed"); setFallback(text); }
  }

  const navItems = ["services", "work", "team", "process", "faq"] as const;
  const activeProject = selected === null ? null : work.items[selected];
  const languageSelector = <Select value={locale} onValueChange={changeLanguage}><SelectTrigger className="lang-select" aria-label={t("navigation.languageLabel")}><Globe2 size={16} aria-hidden="true" /><SelectValue /></SelectTrigger><SelectContent position="popper">{locales.map(lng => <SelectItem value={lng} key={lng}><span lang={htmlLanguages[lng]}>{languageNames[lng]}</span></SelectItem>)}</SelectContent></Select>;

  return <div className="studio-page">
    <a href="#main" className="skip-link">{t("accessibility.skipToContent")}</a>
    <motion.div className="reading-progress" style={{ scaleX: reduced ? 0 : progress }} aria-hidden="true" />
    <header className="site-header"><div className="shell header-inner">
      <a href={`/${locale}/`} className="brand" aria-label={t("brand.homeLabel")}><BrandMark /><span className="brand-name">{t("brand.name")}<span className="brand-caption">{t("footer.credit")}</span></span></a>
      <nav className="desktop-nav" aria-label={t("navigation.primaryLabel")}>{navItems.map(id => <a href={`#${id}`} key={id}>{t(`navigation.${id}`)}</a>)}</nav>
      <div className="header-actions">
        {languageSelector}
        <Button asChild className="header-cta"><a href="#contact">{t("navigation.contact")}</a></Button>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}><SheetTrigger asChild><Button variant="ghost" size="icon" className="mobile-menu" aria-label={t("navigation.menuLabel")}><Menu /></Button></SheetTrigger><SheetContent showCloseButton={false}><SheetHeader><SheetTitle className="mobile-nav-title"><BrandMark />{t("brand.name")}</SheetTitle><SheetDescription>{t("brand.tagline")}</SheetDescription></SheetHeader><SheetClose asChild><Button variant="ghost" size="icon" className="case-close" aria-label={t("navigation.closeMenuLabel")}><X /></Button></SheetClose><nav className="mobile-nav-links" aria-label={t("navigation.mobileLabel")}>{[...navItems, "contact"].map(id => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{t(`navigation.${id}`)}</a>)}</nav></SheetContent></Sheet>
      </div>
    </div></header>

    <main id="main">
      <section className="hero-region" ref={heroRef}>
        <div className="hero-shader" aria-hidden="true"><MeshGradient colors={["#faf5ee", "#edc2a0", "#ba7555", "#e9c18b"]} speed={reduced ? 0 : 0.65} distortion={1.1} swirl={0.8} style={{ width: "100%", height: "100%" }} /></div>
        <div className="shell"><div className="hero">
          <div className="hero-text">
            <Reveal><p className="eyebrow">{hero.eyebrow}</p></Reveal>
            <h1 key={locale}>{e.title.split("\n").map((line, i) => <span className="title-line" key={line}><motion.span initial={reduced ? false : { y: "110%", rotate: 5 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1.05, delay: 0.13 + i * 0.16, ease }}>{i === 0 ? line : <em>{line}</em>}</motion.span></span>)}</h1>
            <Reveal delay={0.22}><p className="hero-copy">{hero.description}</p><div className="hero-actions"><Button asChild size="lg" className="pill-button"><a href="#services">{hero.primaryCta}</a></Button><Button asChild variant="outline" size="lg" className="pill-button"><a href="#work">{hero.secondaryCta}</a></Button></div><p className="hero-note"><Check size={16} />{hero.note}</p></Reveal>
          </div>
          <motion.div className="hero-feature" style={reduced ? {} : { y: heroY, rotate: heroRotate }}>
            <Tilt><motion.div className="hero-art-frame" animate={reduced ? {} : { y: [0, -18, 0], rotate: [0, 2, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><img className="feature-image" src={images[0]} width={1400} height={875} alt={e.imageCredit} fetchPriority="high" /><div className="feature-floating-label"><span>{e.selected}</span><strong>{work.items[0].subtitle}</strong></div></motion.div></Tilt>
            <motion.div className="feature-stamp" animate={reduced ? {} : { rotate: [-12, 5, -12], y: [0, 13, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} aria-hidden="true"><SealShape className="stamp-depth" strokeWidth={.8} /><SealShape className="stamp-shape" strokeWidth={.8} /><span className="stamp-content"><Sparkles className="stamp-sparkle" strokeWidth={1.5} /><span>{e.craft.split("\n").map(x => <span key={x} style={{display:"block"}}>{x}</span>)}</span><span className="stamp-rule" /></span></motion.div>
            <motion.div className="secondary-art" animate={reduced ? {} : { y: [0, 20, 0], rotate: [5, -2, 5] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}><img src={images[2]} alt={e.artworkCredit} width={1672} height={941} /><span>{work.items[2].title}</span></motion.div>
            <div className="feature-caption"><p>{e.imageCredit}</p><Button variant="link" className="text-link" onClick={() => openProject(0)}>{e.detail}</Button></div>
          </motion.div>
        </div></div>
      </section>
      <div className="shell"><div className="values-strip">{hero.highlights.map((text, i) => { const Icon = [MousePointer2, MonitorSmartphone, Globe2][i]; return <span key={text}><Icon aria-hidden="true" />{text}</span>; })}</div></div>

      <section id="services" className="section shell"><Reveal><div className="section-intro"><div><span className="section-no">01 / {services.eyebrow}</span><h2>{services.title}</h2></div><p className="section-description">{services.description}</p></div></Reveal>
        <div className="service-grid">{services.items.map((item, i) => {const Icon = [MonitorSmartphone, Layers3, Workflow][i]; return <Reveal delay={i * 0.09} key={item.id}><Tilt><Card className="service-card"><div className="service-icon"><Icon size={24} strokeWidth={1.6} aria-hidden="true" /></div><h3>{item.title}</h3><p>{item.description}</p><ul>{item.deliverables.map(x => <li key={x}>{x}</li>)}</ul>{i < 2 ? <Button variant="link" className="text-link" onClick={() => openProject(i)}>{item.cta}</Button> : <Button variant="link" asChild className="text-link"><a href="#contact">{item.cta}</a></Button>}</Card></Tilt></Reveal>;})}</div><p className="service-hint">{services.unsureDescription}</p>
      </section>

      <section id="work" className="section work-section"><div className="shell"><Reveal><div className="section-intro"><div><span className="section-no">02 / {work.eyebrow}</span><h2>{work.title}</h2></div><p className="section-description">{work.description}</p></div></Reveal><div className="work-grid">
        {work.items.map((item, i) => <motion.div className={i === 0 ? "work-main-wrap" : ""} key={item.id} initial={reduced ? false : { opacity: 0, y: 70, rotate: i === 0 ? -4 : 4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .9, ease, delay: i * .06 }} whileHover={reduced ? {} : { y: -7 }}><Card className={`work-card ${i > 0 ? "work-small" : ""}`}>
          {i === 1 ? <div className="read-cover"><BookOpen aria-hidden="true" /><strong>{e.readerCover.split("\n").map(x => <span key={x} style={{display:"block"}}>{x}</span>)}</strong><p>{e.readerLabel}</p></div> : <img className="work-cover" src={images[i]} width={i === 0 ? 1400 : 1672} height={i === 0 ? 875 : 941} alt={i === 0 ? e.imageCredit : e.artworkCredit} loading="lazy" />}
          <div className="work-content"><Badge className="work-tag">{item.category}</Badge><h3>{i === 0 ? item.subtitle : item.title}</h3><p>{e.solutions[i]}</p><Button variant="link" className="text-link" onClick={() => openProject(i)}>{e.detail}</Button></div>
        </Card></motion.div>)}
        </div><div className="more-work"><span>{e.more}</span><a href="https://example.com/" target="_blank" rel="noopener noreferrer">{e.village}<span className="sr-only"> · {t("accessibility.opensNewTab")}</span></a><a href="https://report.example.com/" target="_blank" rel="noopener noreferrer">{e.report}<span className="sr-only"> · {t("accessibility.opensNewTab")}</span></a></div></div></section>

      <section id="team" className="section team-section" aria-labelledby="team-title"><div className="shell">
        <Reveal><div className="section-intro"><div><span className="section-no">03 / {team.eyebrow}</span><h2 id="team-title">{team.title.replace("\n", " ")}</h2></div><p className="section-description">{team.description}</p></div></Reveal>
        <div className="team-grid">
          <Reveal><Tilt className="h-full"><Card className="team-member team-lead"><div className="team-card-top"><Badge className="work-tag">{team.memberLabel}</Badge><span className="team-number" aria-hidden="true">01</span></div><BrandMark /><div><h3>{team.founder.name}</h3><p className="team-role">{team.founder.role}</p></div><div className="team-bio">{team.founder.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><div className="team-tags">{team.founder.tags.map(tag => <Badge key={tag} variant="outline" className="work-tag">{tag}</Badge>)}</div></Card></Tilt></Reveal>
          <Reveal delay={.12}><Tilt className="h-full"><Card className="team-member team-engineer"><div className="team-card-top"><Badge className="work-tag">{team.memberLabel}</Badge><span className="team-number" aria-hidden="true">02</span></div><motion.div className="team-member-icon" aria-hidden="true" animate={reduced ? {} : { y: [0, -10, 0], rotate: [-4, 4, -4] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><Code2 size={30} strokeWidth={1.5} /></motion.div><div className="team-engineer-name"><h3>{team.engineer.name}</h3><p className="team-role">{team.engineer.role}</p></div></Card></Tilt></Reveal>
        </div>
        <div className="team-roles">{team.functions.map((role, index) => { const Icon = index === 0 ? PenTool : Workflow; return <Reveal key={role.id} delay={index * .12}><Card className="team-role-card"><div className="team-card-top"><Badge className="work-tag">{team.functionLabel}</Badge><span className="team-role-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.6} /></span></div><h3>{role.name}</h3><p>{role.description}</p></Card></Reveal>; })}</div>
        <Reveal><p className="team-note">{team.note}</p></Reveal>
      </div></section>

      <section id="process" className="section shell"><Reveal><div className="section-intro"><div><span className="section-no">04 / {process.eyebrow}</span><h2>{process.title.replace("\n", " ")}</h2></div><p className="section-description">{process.description}</p></div></Reveal><div className="process-grid">{process.steps.map((step, i) => <Reveal delay={i * .13} key={step.number}><div className="process-item"><span className="step">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></div></Reveal>)}</div><Reveal><p className="process-note"><Check size={18} />{process.note}</p></Reveal></section>

      <section id="faq" className="section shell"><div className="faq-layout"><Reveal><div className="faq-left"><span className="section-no">05 / {faq.eyebrow}</span><h2>{faq.title}</h2><p>{faq.description}</p></div></Reveal><Reveal delay={.12}><Accordion type="single" collapsible className="faq-list">{faq.items.map(item => <AccordionItem value={item.id} key={item.id}><AccordionTrigger>{item.question}</AccordionTrigger><AccordionContent>{item.answer}</AccordionContent></AccordionItem>)}</Accordion></Reveal></div></section>

      <section id="contact" className="contact-section shell"><Reveal><div className="contact-card"><div><span className="section-no">06 / {contact.eyebrow}</span><h2>{contact.title}</h2><p>{contact.description}</p><Button asChild className="pill-button contact-button"><a href={contact.groupUrl} target="_blank" rel="noopener noreferrer" aria-label={t("accessibility.contactGroupLink")}><MessageCircle size={18} />{contact.primaryCta}</a></Button><p className="contact-note">{contact.groupLabel}<br />{contact.groupNotice}</p></div>
        <div className="brief-form"><h3>{contact.templateTitle}</h3><Label htmlFor="business">{contact.templateFields[0]}</Label><Input id="business" value={business} onChange={ev => {setBusiness(ev.target.value);setFeedback("idle");}} autoComplete="off" maxLength={200} /><Label htmlFor="need">{contact.templateFields[1]}</Label><Textarea id="need" value={need} onChange={ev => {setNeed(ev.target.value);setFeedback("idle");}} placeholder={e.placeholder} maxLength={3000} /><Button className="copy-button" onClick={copyBrief}>{feedback === "copied" ? <Check size={16} /> : <Copy size={16} />}{contact.secondaryCta}</Button><p className="brief-feedback" role="status" aria-live="polite">{feedback === "copied" ? contact.copied : feedback === "failed" ? contact.copyFailed : ""}</p>{feedback === "failed" && <Textarea readOnly value={fallback} aria-label={contact.copyFallbackLabel} onFocus={ev => ev.target.select()} />}<p className="brief-local">{e.local}</p></div>
      </div></Reveal></section>
    </main>

    <footer className="site-footer"><div className="shell footer-inner"><div className="footer-brand"><BrandMark /><p>© 2026 {t("footer.copyright")} · {t("footer.description")}</p></div><div className="footer-links"><a href="#main">{t("footer.backToTop")}</a><a href={contact.groupUrl} target="_blank" rel="noopener noreferrer">{t("footer.groupLink")}<span className="sr-only"> · {t("accessibility.opensNewTab")}</span></a></div></div></footer>

    <Dialog open={selected !== null} onOpenChange={open => {if (!open) closeProject();}}><DialogContent className="case-dialog" showCloseButton={false} onCloseAutoFocus={ev => {ev.preventDefault();if(focusContactRef.current){document.getElementById("business")?.focus({preventScroll:true});focusContactRef.current=false;}else{(triggerRef.current?.isConnected ? triggerRef.current : document.querySelector<HTMLElement>(".brand"))?.focus({preventScroll:true});}}}>
      {activeProject && selected !== null && <><div className="pr-10">{languageSelector}</div><DialogHeader><Badge className="work-tag w-fit">{activeProject.projectType}</Badge><DialogTitle>{selected === 0 ? activeProject.subtitle : activeProject.title}</DialogTitle><DialogDescription>{activeProject.description}</DialogDescription></DialogHeader><DialogClose asChild><Button variant="ghost" size="icon" className="case-close" aria-label={t("states.close")}><X /></Button></DialogClose>
        {images[selected] && <img className="case-image" src={images[selected]} width={1400} height={875} alt={selected === 0 ? e.imageCredit : e.artworkCredit} />}
        <div className="case-details"><div><h3>{e.problem}</h3><p>{e.problems[selected]}</p></div><div><h3>{e.solution}</h3><p>{e.solutions[selected]}</p></div></div>
        {selected === 1 && <div className="reader-demo"><div className="reader-toolbar"><span>{e.example}</span><div className="flex gap-2"><Button size="icon" variant="outline" aria-label={e.smaller} onClick={() => setFontSize(x => Math.max(16, x - 2))} disabled={fontSize <= 16}><Minus /></Button><Button size="icon" variant="outline" aria-label={e.larger} onClick={() => setFontSize(x => Math.min(26, x + 2))} disabled={fontSize >= 26}><Plus /></Button></div></div><h3 className="mt-4 text-xl">{e.sampleTitle}</h3><p style={{fontSize}}>{e.sample}</p></div>}
        <p className="case-note">{e.notes[selected]}</p><div className="flex flex-wrap gap-3">{activeProject.url && <Button asChild className="pill-button"><a href={activeProject.url} target="_blank" rel="noopener noreferrer">{work.visitLabel}<span className="sr-only"> · {t("accessibility.opensNewTab")}</span></a></Button>}<Button variant="outline" asChild className="pill-button"><a href="#contact" onClick={discussProject}>{work.discussLabel}</a></Button></div>
      </>}
    </DialogContent></Dialog>
    <span className="sr-only" role="status" aria-live="polite">{t("states.languageChanged")}</span>
  </div>;
}
