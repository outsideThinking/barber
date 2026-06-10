const SectionHeading = ({ eyebrow, title, text }) => (
  <div className="section-heading">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
);

export default SectionHeading;
