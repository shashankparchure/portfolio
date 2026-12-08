import { contact } from "../data/homepage";
import ContactForm from "./ContactForm";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section className="chapter chapter--contact" id="contact" aria-labelledby="contact-heading">
      <div className="chapter-container contact-layout">
        <div className="contact-copy">
          <SectionHeading
            number="07"
            label="THE NEXT INNINGS"
            title="The next innings is always the most interesting one."
            description="Connect about engineering, machine learning, computer vision or a useful problem worth solving together."
            id="contact-heading"
          />

          <a className="contact-email" href={`mailto:${contact.email}`}>
            <span className="contact-email__label">EMAIL</span>
            <span>{contact.email}</span>
            <span aria-hidden="true">↗</span>
          </a>

          <div className="contact-resumes">
            <p>RÉSUMÉS</p>
            <div>
              {contact.resumes.map((resume) => (
                <a href={resume.href} download key={resume.href}>
                  {resume.label}<span aria-hidden="true"> ↓</span>
                </a>
              ))}
            </div>
          </div>

          <ul className="contact-socials" aria-label="Social profiles">
            {contact.socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}<span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-form-panel">
          <p className="contact-form-panel__eyebrow">START A CONVERSATION</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
