import Image from "next/image";
import { skillGroups, skillLogoFiles } from "../data/homepage";
import SectionHeading from "./SectionHeading";

export default function Playbook() {
  return (
    <section
      className="chapter chapter--playbook"
      id="playbook"
      aria-labelledby="playbook-heading"
    >
      <div className="playbook-logo-wall" aria-hidden="true">
        {Array.from({ length: 5 }, (_, repeat) =>
          skillLogoFiles.map((logo) => (
            <Image
              className="playbook-logo-wall__icon"
              src={`/skill-logos/${logo}.svg`}
              alt=""
              width={64}
              height={64}
              loading="lazy"
              unoptimized
              draggable="false"
              key={`${logo}-${repeat}`}
            />
          )),
        )}
      </div>
      <div className="chapter-container playbook-layout">
        <div className="playbook-intro">
          <SectionHeading
            number="03"
            label="THE PLAYBOOK"
            title="A toolkit, not a scorecard."
            description="A practical range across machine learning, vision, software and systems. Skills are grouped for quick scanning—without proficiency ratings."
            id="playbook-heading"
          />
        </div>

        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <section className="skill-group" key={group.title} aria-labelledby={`skill-group-${index}`}>
              <div className="skill-group__heading">
                <span className="skill-group__number">{String(index + 1).padStart(2, "0")}</span>
                <h3 id={`skill-group-${index}`}>{group.title}</h3>
              </div>
              <ul className="skill-group__list">
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
