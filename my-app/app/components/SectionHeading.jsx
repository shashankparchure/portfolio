export default function SectionHeading({ number, label, title, description, id }) {
  return (
    <header className="chapter-heading">
      <p className="chapter-heading__eyebrow">
        <span>{number}</span>
        <span aria-hidden="true">/</span>
        <span>{label}</span>
      </p>
      <h2 className="chapter-heading__title" id={id}>
        {title}
      </h2>
      {description && <p className="chapter-heading__description">{description}</p>}
    </header>
  );
}
