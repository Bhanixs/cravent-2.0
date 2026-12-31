export { Ticker } from "@/components/service-motion/ticker";
import { Link } from "@tanstack/react-router";
import { ResponsiveImage } from "./responsive-image";
import { ProcessPreview } from "@/components/service-motion/process";
import { useProcessSelection } from "@/components/service-motion/use-process-selection";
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
        onPointerUp={(event) => {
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
      <p>Tell us about your collection. Prepare an email to Cravent with your details.</p>
      <div className="form-grid">
        <label>
          Name <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Work email{" "}
          <input type="email" name="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>
          Label or business name{" "}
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
        Tell us about your collection <textarea name="project" rows={4} required maxLength={1200} />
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
          <a href={contact.whatsapp}>Connect on WhatsApp</a>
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

export function WorkButton({ project }: { project: Work }) {
  return (
    <DialogButton
      className="action action-outline work-action"
      label={`See the ${project.name} case study`}
      title={project.name}
    >
      {project.services && <p className="work-tags">{project.services}</p>}
      <p>{project.description}</p>
      {project.caseStudySlug && (
        <Link to="/work/$slug" params={{ slug: project.caseStudySlug }}>
          View case study
        </Link>
      )}
    </DialogButton>
  );
}

export function ProcessSteps() {
  const { current, stepProps } = useProcessSelection();

  return (
    <div className="process-layout">
      <ol className="process-steps">
        {process.map(([title, description], index) => (
          <li key={title}>
            <button type="button" {...stepProps(index)}>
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
      <ProcessPreview className="process-image" active={current !== null}>
        <ResponsiveImage
          src={assets.understand}
          widths={[384, 640, 750, 828, 1080, 1200, 1232]}
          alt={current === null ? "Cravent" : ""}
          sizes="(min-width: 1200px) 35vw, (min-width: 700px) 40vw, 95vw"
        />
        {process.map(([title], index) => (
          <img
            key={title}
            className="fill-image process-step-image"
            src={processPhotos[title]}
            alt=""
            loading="lazy"
            decoding="async"
            data-active={current === index}
          />
        ))}
        <figcaption className="sr-only">
          Cravent process: {(process[current ?? 0] ?? process[0])[0]}
        </figcaption>
      </ProcessPreview>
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
