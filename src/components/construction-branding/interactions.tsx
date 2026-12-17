import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  CONSTRUCTION_ASSET_BASE,
  contact,
  faqs,
  processSteps,
  sectionLinks,
  type WorkProject,
} from "./data";
import { figmaAssets } from "./figma-assets";

export function SectionNav() {
  return (
    <nav className="section-nav" aria-label="On this page">
      {sectionLinks.map(({ href, label }) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function Ticker({ text }: { text: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="ticker" data-paused={paused}>
      <div className="ticker-viewport" aria-hidden="true">
        <div className="ticker-track">
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
      <button
        type="button"
        className="motion-toggle"
        aria-label={paused ? "Resume decorative motion" : "Pause decorative motion"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}

function DialogButton({
  label,
  className,
  title,
  children,
}: {
  label: ReactNode;
  className?: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        className="site-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) ref.current?.close();
        }}
      >
        <div className="dialog-inner">
          <button
            type="button"
            className="dialog-close"
            aria-label="Close dialog"
            onClick={() => ref.current?.close()}
          >
            ×
          </button>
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
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBrand: ${brand}\nStage: ${stage}\n\n${project}`,
    );
    setEmailLink(`mailto:${contact.email}?subject=${subject}&body=${body}`);
  }

  return (
    <form className="audit-form" onSubmit={prepareDraft} onChange={() => setEmailLink("")}>
      <p>Share a few details about your business or project to prepare an email to Cravent.</p>
      <div className="form-grid">
        <label>
          Name <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Work email <input type="email" name="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>
          Business or property name{" "}
          <input name="brand" autoComplete="organization" required maxLength={120} />
        </label>
        <label>
          Brand stage{" "}
          <select name="stage" defaultValue="" required>
            <option value="" disabled>
              Select a stage
            </option>
            <option>Pre-launch</option>
            <option>Launch stage</option>
            <option>Growth stage</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label>
        Tell us about your project <textarea name="project" rows={4} required maxLength={1200} />
      </label>
      <button className="action action-primary" type="submit">
        Prepare email
      </button>
      {emailLink && (
        <p className="draft-ready" role="status">
          Your draft is ready. <a href={emailLink}>Open it in your email app</a>.
        </p>
      )}
    </form>
  );
}

export function AuditButton({
  className = "action action-primary",
  children = "Book a growth audit",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <DialogButton className={className} label={children} title="Book a growth audit">
      <AuditForm />
    </DialogButton>
  );
}

export function ContactButton() {
  return (
    <DialogButton
      className="action action-outline"
      label={`WhatsApp us, call ${contact.phone}`}
      title="Contact Cravent"
    >
      <ul className="contact-options">
        <li>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            Connect on WhatsApp
          </a>
        </li>
        <li>
          <a href={contact.tel}>Call {contact.phone}</a>
        </li>
        <li>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
      </ul>
    </DialogButton>
  );
}

export function WorkButton({ project }: { project: WorkProject }) {
  return (
    <DialogButton
      className="action action-outline work-action"
      label={`See the ${project.name} case study`}
      title={project.name}
    >
      {project.services && <p className="work-tags">{project.services}</p>}
      <p>{project.description}</p>
      {project.caseStudySlug && (
        <p className="draft-ready" style={{ marginTop: "1rem" }}>
          <Link to="/work/$slug" params={{ slug: project.caseStudySlug }}>
            Open the full {project.name} case study →
          </Link>
        </p>
      )}
    </DialogButton>
  );
}

export function ProcessSteps() {
  const [selected, setSelected] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const current = preview ?? selected;

  return (
    <div className="process-layout">
      <ol className="process-steps">
        {processSteps.map(({ title, description }, index) => (
          <li key={title}>
            <button
              type="button"
              aria-pressed={selected === index}
              data-active={current === index}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setPreview(index);
              }}
              onPointerLeave={() => setPreview(null)}
              onClick={() => {
                setPreview(null);
                setSelected(index);
              }}
            >
              <span className="process-number" aria-hidden="true">
                {index + 1}.
              </span>
              <span>
                <strong>{title}</strong>
                <span>{description}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <motion.figure
        className="process-image"
        initial={false}
        animate={{ scale: current !== null && !reduceMotion ? 1.009 : 1 }}
        transition={{ duration: 0.22 }}
      >
        <img
          decoding="async"
          loading="lazy"
          src={figmaAssets.processCover}
          alt="Cravent"
          srcSet={[256, 384, 640, 750, 828, 1080, 1200, 1232]
            .map((width) => `${CONSTRUCTION_ASSET_BASE}/process-${width}.webp ${width}w`)
            .join(", ")}
          sizes="(min-width: 1200px) 35vw, (min-width: 700px) 40vw, 95vw"
          className="fill-image"
          data-active={current === null}
          aria-hidden={current !== null}
        />
        {processSteps.map(({ title, image }, index) => (
          <img
            decoding="async"
            loading="lazy"
            key={title}
            src={image}
            alt=""
            className="fill-image"
            data-active={current === index}
          />
        ))}
      </motion.figure>
    </div>
  );
}

export function FaqList() {
  return (
    <div className="faq-list">
      {faqs.map(({ question, answer }) => (
        <details key={question} name="branding-faq" className="faq-item">
          <summary>
            {question}
            <span aria-hidden="true" className="faq-icon" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
