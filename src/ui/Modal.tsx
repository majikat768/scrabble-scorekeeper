type ModalProps = {
  onClose: () => void;
  children?: React.ReactNode;
};

export default function Modal({ onClose, children }: ModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {children}
        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
