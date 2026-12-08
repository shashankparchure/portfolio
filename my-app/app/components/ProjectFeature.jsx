import ProjectVisual from "./ProjectVisual";

function ProjectResult({ project }) {
  if (project.result) {
    return (
      <div className="project-result">
        <p className="project-result__eyebrow">REPORTED RESULT</p>
        <p className="project-result__headline">
          <strong>{project.result.value}</strong>
          <span>{project.result.label}</span>
        </p>
        <p className="project-result__detail">{project.result.detail}</p>
      </div>
    );
  }

  if (project.results) {
    return (
      <div className="project-result">
        <p className="project-result__eyebrow">REPORTED BENCHMARK RESULTS</p>
        <ul className="project-result__list">
          {project.results.map((result) => (
            <li key={`${result.value}-${result.context}`}>
              <strong>{result.value}</strong>
              <span>{result.context}</span>
            </li>
          ))}
        </ul>
        {project.resultNote && <p className="project-result__note">{project.resultNote}</p>}
      </div>
    );
  }

  return (
    <div className="project-result project-result--pending">
      <p className="project-result__eyebrow">IMPACT DETAIL</p>
      <p className="project-result__note">{project.resultNote}</p>
    </div>
  );
}

export default function ProjectFeature({ project }) {
  const headingId = `project-${project.slug}-heading`;

  return (
    <article
      className={`project-feature ${Number(project.number) % 2 === 0 ? "project-feature--reverse" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="project-feature__copy">
        <p className="project-feature__meta">
          <span>EXPEDITION {project.number}</span>
          {project.period && <span>{project.period}</span>}
        </p>
        <h3 id={headingId} className="project-feature__title">
          {project.name}
          <span>{project.subtitle}</span>
        </h3>
        <p className="project-feature__problem">{project.problem}</p>
        <p className="project-feature__approach">{project.approach}</p>

        {project.facts?.length > 0 && (
          <div className="project-feature__facts">
            <span>SCOPE</span>
            <ul>
              {project.facts.map((fact) => <li key={fact}>{fact}</li>)}
            </ul>
          </div>
        )}

        <ProjectResult project={project} />

        <div className="project-feature__stack">
          <p>TOOLS &amp; METHODS</p>
          <ul>
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        {project.links.length > 0 && (
          <div className="project-feature__links">
            {project.links.map((link) => (
              <a href={link.href} target="_blank" rel="noopener noreferrer" key={link.href}>
                {link.label}<span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
      <ProjectVisual project={project} />
    </article>
  );
}
