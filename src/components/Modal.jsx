import { useEffect, useRef } from "react";
import { Close } from "./icons.jsx";

export default function Modal({
  onClose,
  labelledBy,
  size = "md",
  resetKey,
  className = "",
  children,
}) {
  const dialogRef = useRef(null);
  const viewportRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    if (resetKey === undefined) return;
    viewportRef.current?.scrollTo({ top: 0 });
  }, [resetKey]);

  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--${size} ${className}`.trim()}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current || event.target === viewportRef.current) onClose();
      }}
    >
      <div className="modal__viewport" ref={viewportRef}>
        <div className="modal__frame">
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close dialog">
            <Close size={20} />
          </button>
          {children}
        </div>
      </div>
    </dialog>
  );
}
