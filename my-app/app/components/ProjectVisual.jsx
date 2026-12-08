import Image from "next/image";

export default function ProjectVisual({ project }) {
  const visual = project.visual;

  return (
    <figure className={`project-visual project-visual--${project.slug}`}>
      <div className={`project-visual__stage${visual ? " project-visual__stage--media" : ""}`}>
        {visual?.kind === "image" && (
          <Image
            className="project-visual__image"
            src={visual.src}
            alt={visual.alt}
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        )}
        {visual?.kind === "sam2-comparison" && (
          <>
            <Image
              className="project-visual__image project-visual__image--comparison"
              src={visual.comparison}
              alt={visual.comparisonAlt}
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
              unoptimized
            />
            <div className="project-visual__pipeline">
              <Image
                src={visual.pipeline}
                alt={visual.pipelineAlt}
                fill
                sizes="(max-width: 760px) 42vw, 18vw"
              />
            </div>
          </>
        )}
        {!visual && (
          <div className="project-visual__placeholder" aria-hidden="true">
            <span className="project-visual__index">{project.number} / FIELD NOTE</span>
            <span className="project-visual__watermark">{project.name}</span>
            <span className="project-visual__axis project-visual__axis--one" />
            <span className="project-visual__axis project-visual__axis--two" />
            <span className="project-visual__signal" />
            <span className="project-visual__status">EVIDENCE SLOT</span>
          </div>
        )}
      </div>
      <figcaption>
        <span className="project-visual__caption-label">
          {visual ? "PROJECT EVIDENCE" : "Temporary visual placeholder"}
        </span>
        <span>{visual?.caption ?? project.visualNeed}</span>
      </figcaption>
    </figure>
  );
}
