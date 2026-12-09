import Reveal from "../Reveal/Reveal";

// Shared heading used by every section (styles: .title-section in index.css).
export default function SectionTitle({ kicker, title }) {
  return (
    <Reveal className="title-section">
      <span className="line" aria-hidden="true"></span>
      <p className="title">{kicker}</p>
      <h2 className="detals">{title}</h2>
    </Reveal>
  );
}
