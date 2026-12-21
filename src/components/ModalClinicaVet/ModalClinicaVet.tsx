import { useEffect, type ReactNode } from "react";
import { IconX } from "../UIKit/UIIcons/IconX";

type ModalProps = {
  titulo: string;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  children: ReactNode;
  className?: string;
  closeButtonLabel?: string;
  closeIconSize?: number;
  actions?: ReactNode;
};

export function Campo({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export function ModalClinicaVet({
  titulo,
  onClose,
  onSubmit,
  children,
  className,
  closeButtonLabel,
  closeIconSize,
  actions,
}: ModalProps) {
  // Cerrar con Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(new FormData(e.currentTarget));
  };

  return (
    <section className={["modal-section", className].filter(Boolean).join(" ")}>
      <div className="modal-container">
        {closeButtonLabel ? (
          <div className="modal-header">
            <h3 className="modal-title">{titulo}</h3>
            <button
              type="button"
              className="modal-close"
              aria-label={closeButtonLabel}
              onClick={onClose}
            >
              <IconX size={closeIconSize ?? 18} color="currentColor" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <h3 className="modal-title">{titulo}</h3>
        )}
        <form onSubmit={handleSubmit}>
          {children}
          {actions ?? (
            <div className="form-row">
              <button type="button" onClick={onClose}>Cancel</button>
              <button type="submit">Ok</button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}