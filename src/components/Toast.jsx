import { useState } from 'react';
import { X } from 'lucide-react';

/**
 * Toast Component - Displays temporary notifications
 * @param {Object} props
 * @param {string} props.id - Unique identifier for the toast
 * @param {string} props.message - Toast message text
 * @param {string} props.type - Type: 'success', 'error', 'info'
 * @param {function} props.onClose - Callback to remove toast
 */
function Toast({ id, message, type = 'info', onClose }) {
  // Determine styling based on toast type
  const typeStyles = {
    success: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      text: 'text-green-200',
      icon: '✓',
      iconColor: 'text-green-400'
    },
    error: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      text: 'text-red-200',
      icon: '⚠',
      iconColor: 'text-red-400'
    },
    info: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      text: 'text-blue-200',
      icon: 'ℹ',
      iconColor: 'text-blue-400'
    }
  };

  const style = typeStyles[type] || typeStyles.info;

  return (
    <div
      className={`animate-in slide-in-from-top-5 fade-in-0 pointer-events-auto mb-3 flex items-start gap-3 rounded-lg border px-4 py-3 ${style.bg} ${style.border} ${style.text}`}
      role="alert"
      aria-live="polite"
    >
      <span className={`text-lg font-bold ${style.iconColor} flex-shrink-0 mt-0.5`}>
        {style.icon}
      </span>
      <span className="flex-1 text-sm font-medium">{message}</span>
      <button
        onClick={() => onClose(id)}
        className="flex-shrink-0 rounded-full p-1 transition hover:bg-white/10"
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export default Toast;
