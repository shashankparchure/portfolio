import { journey } from "../data/homepage";
import SectionHeading from "./SectionHeading";

export default function Journey() {
  return (
    <section
      className="chapter chapter--journey"
      id="journey"
      aria-labelledby="journey-heading"
    >
      <div className="chapter-container journey-layout">
        <div className="journey-intro">
          <SectionHeading
            number="02"
            label="THE JOURNEY"
            title="Built over time."
            description="Education and applied engineering work—each part adds a different view of how systems work."
            id="journey-heading"
          />
          <p className="chapter-side-note">
            A timeline of study and professional experience.
          </p>
        </div>

        <ol className="journey-timeline">
          {journey.map((entry, index) => (
            <li className="journey-entry" key={`${entry.period}-${entry.title}`}>
              <span className="journey-entry__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="journey-entry__content">
                <div className="journey-entry__meta">
                  <span>{entry.category}</span>
                  <span>{entry.period}</span>
                </div>
                <h3>{entry.title}</h3>
                <p className="journey-entry__organization">
                  {entry.organization}
                  {entry.location && <span> · {entry.location}</span>}
                </p>
                {entry.detail && <p className="journey-entry__detail">{entry.detail}</p>}
                {entry.details && (
                  <ul className="journey-entry__details">
                    {entry.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
