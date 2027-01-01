import ShiftDialog from "./ShiftDialog.jsx";
import CaseDialog from "./CaseDialog.jsx";
import NoteDialog from "./NoteDialog.jsx";

export default function DialogHost({ dialog, onClose, onOpenCase }) {
  if (!dialog) return null;
  if (dialog.type === "shift") return <ShiftDialog onClose={onClose} />;
  if (dialog.type === "case") return <CaseDialog caseId={dialog.id} onClose={onClose} onOpenCase={onOpenCase} />;
  if (dialog.type === "note") return <NoteDialog noteId={dialog.id} onClose={onClose} />;
  return null;
}
