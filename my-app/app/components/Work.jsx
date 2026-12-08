import { projects } from "../data/homepage";
import ProjectFeature from "./ProjectFeature";
import SectionHeading from "./SectionHeading";

export default function Work() {
  return (
    <section
      className="chapter chapter--expeditions"
      id="expeditions"
      aria-labelledby="expeditions-heading"
    >
      <div className="chapter-container">
        <div className="expeditions-heading-layout">
          <SectionHeading
            number="04"
            label="THE EXPEDITIONS"
            title="Problems worth building for."
            description="Four projects across computer vision, video understanding, audio and campus systems. Each summary stays close to the work and the evidence available."
            id="expeditions-heading"
          />
          <p className="expeditions-heading-note">
            Project evidence from the RoadLens, hostel allocation, Linguistix and Motion-Aware SAM2 demos.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => <ProjectFeature project={project} key={project.slug} />)}
        </div>
      </div>
    </section>
  );
}
