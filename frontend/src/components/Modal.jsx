import { createPortal } from "react-dom";

export default function Modal({ open, title, onClose, children, actions }) {
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-lg shadow">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>
        <div className="p-4">{children}</div>
        <div className="p-4 border-t flex justify-end gap-2">{actions}</div>
      </div>
    </div>,
    document.body
  );
}
