import { Link } from "@tanstack/react-router";
import { ResponsiveImage } from "./responsive-image";
import { motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { contact, faqs, process, sectionLinks, type Work } from "./branding";
import { assets } from "./figma-assets";

const Understand = "/assets/fashion-branding/01_Fashion_Understand.jpg";
const Define = "/assets/fashion-branding/01_Fashion_Define.jpg";
const Build = "/assets/fashion-branding/01_Fashion_Build.jpg";
const Launch = "/assets/fashion-branding/01_Fashion_Launch.jpg";
const Improve = "/assets/fashion-branding/01_Fashion_Improve.jpg";

const processPhotos = { Understand, Define, Build, Launch, Improve };

export function SectionNav() {
  return <nav className="section-nav" aria-label="On this page">
    {sectionLinks.map(({href, label}) => <a key={href} href={href}>{label}</a>)}
  </nav>;
}

export function Ticker({ text }: { text: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="ticker" data-paused={paused}>
      <div className="ticker-viewport" aria-hidden="true">
        <div className="ticker-track"><span>{text}</span><span>{text}</span></div>
      </div>
      <button type="button" className="motion-toggle" aria-label={paused ? "Resume decorative motion" : "Pause decorative motion"}
        onClick={() => setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button>
    </div>
  );
}

function DialogButton({ label, className, title, children }: {
  label: ReactNode;
  className?: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>{label}</button>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- Backdrop dismissal supplements native Escape and the close button. */}
      <dialog ref={ref} className="site-dialog" aria-labelledby={titleId} onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}>
        <div className="dialog-inner">
          <button type="button" className="dialog-close" aria-label="Close dialog" onClick={() => ref.current?.close()}>×</button>
          <h2 id={titleId}>{title}</h2>
          {children}
        </div>
      </dialog>
    </>
  );
}

function AuditForm() {
  const [emailLink, setEmailLink] = useState("");

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const email = String(form.get("email")).trim();
    const brand = String(form.get("brand")).trim();
    const stage = String(form.get("stage"));
    const project = String(form.get("project")).trim();
    const subject = encodeURIComponent(`Growth Audit enquiry for ${brand}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nBrand: ${brand}\nStage: ${stage}\n\n${project}`);
    setEmailLink(`mailto:${contact.email}?subject=${subject}&body=${body}`);
  }

  return (
    <form className="audit-form" onSubmit={prepareDraft} onChange={() => setEmailLink("")}>
      <p>Tell us about your collection. Prepare an email to Cravent with your details.</p>
      <div className="form-grid">
        <label>Name <input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Work email <input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label>Label or business name <input name="brand" autoComplete="organization" required maxLength={120} /></label>
        <label>Brand stage <select name="stage" defaultValue="" required>
          <option value="" disabled>Select a stage</option>
          <option>Pre-launch</option><option>Launch stage</option><option>Growth stage</option><option>Other</option>
        </select></label>
      </div>
      <label>Tell us about your collection <textarea name="project" rows={4} required maxLength={1200} /></label>
      <button className="action action-primary" type="submit">Prepare email</button>
      {emailLink && <p className="draft-ready" role="status">Your draft is ready. <a href={emailLink}>Open it in your email app</a>.</p>}
    </form>
  );
}

export function AuditButton({ className = "action action-primary", children = "Book a growth audit" }: {
  className?: string;
  children?: ReactNode;
}) {
  return <DialogButton className={className} label={children} title="Book a growth audit"><AuditForm /></DialogButton>;
}

export function ContactButton() {
  return (
    <DialogButton className="action action-outline" label={`WhatsApp us, call ${contact.phone}`} title="Contact Cravent">
      <ul className="contact-options">
        <li><a href={contact.whatsapp}>Connect on WhatsApp</a></li>
        <li><a href={contact.tel}>Call {contact.phone}</a></li>
        <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
      </ul>
    </DialogButton>
  );
}

export function WorkButton({ project }: { project: Work }) {
  return (
    <DialogButton className="action action-outline work-action" label={`See the ${project.name} case study`} title={project.name}>
      {project.services && <p className="work-tags">{project.services}</p>}
      <p>{project.description}</p>
      <Link to="/work/$slug" params={{ slug: "valonk-branding" }}>View case study</Link>
    </DialogButton>
  );
}

export function ProcessSteps() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const active = preview ?? focused;
  const current = active ?? selected;

  return (
    <div className="process-layout">
      <ol className="process-steps">
        {process.map(([title, description], index) => (
          <li key={title}>
            <button
              type="button" aria-pressed={selected === index} data-active={current === index && (active !== null || selected !== 0)}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreview(index); }}
              onPointerLeave={() => setPreview(null)}
              onPointerCancel={() => setPreview(null)}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocused(index); }}
              onBlur={() => setFocused(null)}
              onClick={() => setSelected(index)}
            >
              <span className="process-number" aria-hidden="true">{index + 1}.</span>
              <span><strong>{title}</strong><span>{description}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <motion.figure
        className="process-image"
        initial={false}
        animate={{ scale: (active !== null || current > 0) && !reduceMotion ? 1.009 : 1 }}
        transition={{ duration: 0.22 }}
      >
        <ResponsiveImage src={assets.understand} widths={[384, 640, 750, 828, 1080, 1200, 1232]} alt={active === null ? "Cravent" : ""} sizes="(min-width: 1200px) 35vw, (min-width: 700px) 40vw, 95vw" />
        {process.map(([title], index) => (
          <img key={title} className="fill-image" src={processPhotos[title]} alt=""
            loading="lazy" decoding="async" style={{ opacity: active === index ? 1 : 0 }} />
        ))}
        <figcaption className="sr-only">Cravent process: {(process[current] ?? process[0])[0]}</figcaption>
      </motion.figure>
    </div>
  );
}

export function FaqList() {
  return (
    <div className="faq-list">
      {faqs.map(({ question, answer }) => (
        <details key={question} className="faq-item">
          <summary>{question}<span aria-hidden="true" className="faq-icon" /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
