// Reusable alert message component for clear user feedback
function AlertMessage({ type = 'info', message, onClose }) {
  if (!message) return null;

  return (
    <div className={`alert alert-${type} d-flex justify-content-between align-items-center`}>
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={onClose}
        ></button>
      )}
    </div>
  );
}

export default AlertMessage;
