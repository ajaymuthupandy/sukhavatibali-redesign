import { WHATSAPP } from "./data";

type Props = { label?: string; light?: boolean; className?: string; href?: string; onClick?: React.MouseEventHandler };

/** The one booking CTA used across the site. */
export default function BookButton({ label = "Book Your Stay", light = false, className = "", href = WHATSAPP, onClick }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener" onClick={onClick} className={`book ${light ? "book-light" : ""} ${className}`}>
      <span className="book-label">{label}</span>
      <span className="book-icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 12 12 4M5.5 4H12v6.5" />
        </svg>
      </span>
    </a>
  );
}
