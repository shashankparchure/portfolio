import { achievementGroups } from "../data/homepage";
import SectionHeading from "./SectionHeading";

export default function Scoreboard() {
  return (
    <section
      className="chapter chapter--scoreboard"
      id="scoreboard"
      aria-labelledby="scoreboard-heading"
    >
      <div className="chapter-container scoreboard-layout">
        <div className="scoreboard-intro">
          <SectionHeading
            number="05"
            label="THE SCOREBOARD"
            title="Numbers with context."
            description="A few measures from study, project experiments, IAM workflow scope and campus leadership. They describe different things, so each is labeled on its own terms."
            id="scoreboard-heading"
          />
        </div>

        <div className="achievement-categories">
          {achievementGroups.map((group) => (
            <section
              className="achievement-category"
              key={group.id}
              aria-labelledby={`achievement-category-${group.id}`}
            >
              <h3
                className="achievement-category__title"
                id={`achievement-category-${group.id}`}
              >
                {group.label}
              </h3>
              <ul className="achievement-category__list">
                {group.metrics.map((achievement) => (
                  <li className="achievement-ledger__item" key={achievement.label}>
                    <a href={achievement.href}>
                      <span className="achievement-ledger__index" aria-hidden="true">
                        {achievement.index}
                      </span>
                      <strong>{achievement.value}</strong>
                      <span className="achievement-ledger__label">{achievement.label}</span>
                      <span className="achievement-ledger__context">
                        {achievement.context}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
