import { useEffect } from "react";
import { MODALS_DATA } from "../data/siteData";

export default function ServiceModal({ modalId, onClose }) {
  useEffect(() => {
    if (!modalId) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [modalId, onClose]);

  if (!modalId || !MODALS_DATA[modalId]) return null;
  const data = MODALS_DATA[modalId];

  return (
    <div
      className="modal show"
      role="dialog"
      aria-modal="true"
      aria-label={data.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
          &times;
        </button>
        <span className={`pillar-badge ${data.badgeClass}`}>{data.badge}</span>
        <h3>{data.title}</h3>
        <p>{data.body}</p>
        <a href="#contact" className="btn btn-primary modal-cta" onClick={onClose}>
          {data.cta}
        </a>
      </div>
    </div>
  );
}
