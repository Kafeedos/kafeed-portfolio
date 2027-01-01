import Modal from "./Modal.jsx";
import { noteCovers, notes } from "../data/content.js";
import { ArrowLeft } from "./icons.jsx";

export default function NoteDialog({ noteId, onClose }) {
  const note = notes.find((item) => item.id === noteId) ?? notes[0];

  return (
    <Modal onClose={onClose} labelledBy="note-dialog-title" size="md" resetKey={note.id}>
      <article className="note-dialog">
        <div className="note-dialog__cover">
          <img src={noteCovers[note.cover]} alt="" width="800" height="500" decoding="async" />
        </div>

        <div className="note-dialog__body">
          <div className="note-dialog__meta">
            <span className="note-dialog__tag">{note.tag}</span>
            <span>{note.read}</span>
            <span>Written for this portfolio</span>
          </div>

          <h2 id="note-dialog-title" className="note-dialog__title">
            {note.title}
          </h2>

          {note.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "note-dialog__lead" : undefined}>
              {paragraph}
            </p>
          ))}

          <div className="note-dialog__foot">
            <button type="button" className="pill pill--pink" onClick={onClose}>
              <ArrowLeft size={15} /> Back to field notes
            </button>
            <span className="note-dialog__sign">Abdulkafid Okeji · Abuja</span>
          </div>
        </div>
      </article>
    </Modal>
  );
}
