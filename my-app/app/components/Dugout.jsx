import { dugout } from "../data/homepage";
import DugoutFlashcards from "./DugoutFlashcards";
import SectionHeading from "./SectionHeading";

export default function Dugout() {
  return (
    <section className="chapter chapter--dugout" id="dugout" aria-labelledby="dugout-heading">
      <div className="chapter-container dugout-layout">
        <div className="dugout-statement">
          <SectionHeading
            number="06"
            label="THE DUGOUT"
            title="People are part of the long game."
            description="Quizzing and technical events let me contribute to campus life in group settings. Peer guidance added a more personal dimension: supporting first-year students as they adjusted to living on campus."
            id="dugout-heading"
          />
          <p className="dugout-interest">
            <span>PERSONAL INTEREST</span>
            <strong>{dugout.personalInterest}</strong>
          </p>
        </div>

        <DugoutFlashcards cards={dugout.cards} />
      </div>
    </section>
  );
}
