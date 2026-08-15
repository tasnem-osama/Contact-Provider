function Toast({ message, type, onClose }) {
  return (
    <div className={`toast toast-${type}`}>

      <div className="toast-icon">
        {type === 'success' ? '✓' : '×'}
      </div>

      <div className="toast-content">
        <strong>
          {type === 'success' ? 'Success' : 'Error'}
        </strong>

        <p>{message}</p>
      </div>

      <button
        className="toast-close"
        onClick={onClose}
      >
        ×
      </button>

    </div>
  );
}

export default Toast;