"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const ROTATION_INTERVAL = 6000;
const FLIP_HALF_DURATION = 360;

export default function DugoutFlashcards({ cards }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const isTransitioning = useRef(false);
  const transitionTimeout = useRef(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);

    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(
    () => () => window.clearTimeout(transitionTimeout.current),
    [],
  );

  const transitionTo = useCallback(
    (nextIndex, announceChange = true) => {
      if (
        isTransitioning.current ||
        nextIndex === activeIndex ||
        nextIndex < 0 ||
        nextIndex >= cards.length
      ) {
        return;
      }

      isTransitioning.current = true;
      setIsFlipping(true);
      transitionTimeout.current = window.setTimeout(() => {
        setActiveIndex(nextIndex);
        setIsFlipping(false);
        isTransitioning.current = false;

        if (announceChange) {
          setAnnouncement(`Showing ${cards[nextIndex].category} card.`);
        }
      }, FLIP_HALF_DURATION);
    },
    [activeIndex, cards],
  );

  useEffect(() => {
    if (
      prefersReducedMotion ||
      isPaused ||
      isHovered ||
      isFocused ||
      cards.length < 2
    ) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      transitionTo((activeIndex + 1) % cards.length, false);
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(interval);
  }, [activeIndex, cards.length, isFocused, isHovered, isPaused, prefersReducedMotion, transitionTo]);

  const card = cards[activeIndex];
  const showPrevious = () =>
    transitionTo((activeIndex - 1 + cards.length) % cards.length);
  const showNext = () =>
    transitionTo((activeIndex + 1) % cards.length);
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
  };

  return (
    <div
      className="dugout-flashcards"
      role="region"
      aria-roledescription="carousel"
      aria-label="Campus life flashcards"
      aria-describedby="dugout-flashcards-help"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
    >
      <p className="visually-hidden" id="dugout-flashcards-help">
        {prefersReducedMotion
          ? "Automatic rotation is off because reduced motion is enabled. Use the controls to navigate."
          : "Cards advance every six seconds. Hover or focus to pause, or use the controls to navigate."}
      </p>

      <article
        className="dugout-flashcard"
        role="group"
        data-flipping={isFlipping}
        aria-roledescription="slide"
        aria-label={`${activeIndex + 1} of ${cards.length}: ${card.category}`}
      >
        <div className="dugout-flashcard__meta">
          <span>{card.category}</span>
          <span>{card.period}</span>
        </div>

        <div className="dugout-flashcard__identity">
          <h3>{card.title}</h3>
          <p>{card.organization}</p>
        </div>

        <div className="dugout-flashcard__measure">
          <strong>{card.value}</strong>
          <span>{card.metric}</span>
        </div>

        <p className="dugout-flashcard__detail">{card.detail}</p>
      </article>

      <div className="dugout-flashcards__controls" role="group" aria-label="Flashcard controls">
        <div
          className="dugout-flashcards__indicators"
          role="group"
          aria-label="Choose a flashcard"
        >
          {cards.map((item, index) => (
            <button
              className="dugout-flashcards__indicator"
              type="button"
              key={item.id}
              aria-label={`Show ${item.category.toLowerCase()} card`}
              aria-current={index === activeIndex ? "step" : undefined}
              disabled={isFlipping || index === activeIndex}
              onClick={() => transitionTo(index)}
            >
              <span aria-hidden="true">0{index + 1}</span>
            </button>
          ))}
        </div>

        <div className="dugout-flashcards__actions">
          {!prefersReducedMotion && (
            <button
              className="dugout-flashcards__button dugout-flashcards__pause"
              type="button"
              aria-pressed={isPaused}
              aria-label={isPaused ? "Resume automatic rotation" : "Pause automatic rotation"}
              onClick={() => setIsPaused((paused) => !paused)}
            >
              {isPaused ? "Play" : "Pause"}
            </button>
          )}
          <button
            className="dugout-flashcards__button"
            type="button"
            aria-label="Previous flashcard"
            disabled={isFlipping}
            onClick={showPrevious}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            className="dugout-flashcards__button"
            type="button"
            aria-label="Next flashcard"
            disabled={isFlipping}
            onClick={showNext}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
