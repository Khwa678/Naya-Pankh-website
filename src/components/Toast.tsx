import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastProps {
  toasts: ToastItem[];
  removeToast: (id: string) => void;
}

export default function Toast({ toasts, removeToast }: ToastProps) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full" id="toast-container">
      {toasts.map((toast) => (
        <ToastSingle key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

function ToastSingle({ toast, onClose }: { toast: ToastItem; onClose: () => void; key?: string }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />,
    error: <XCircle className="h-5 w-5 text-rose-500 shrink-0" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />,
    info: <Info className="h-5 w-5 text-blue-500 shrink-0" />,
  };

  const bgStyles = {
    success: 'bg-emerald-50 border-emerald-100 text-emerald-900 dark:bg-zinc-900/90 dark:border-emerald-950 dark:text-emerald-200',
    error: 'bg-rose-50 border-rose-100 text-rose-900 dark:bg-zinc-900/90 dark:border-rose-950 dark:text-rose-200',
    warning: 'bg-amber-50 border-amber-100 text-amber-900 dark:bg-zinc-900/90 dark:border-amber-950 dark:text-amber-200',
    info: 'bg-blue-50 border-blue-100 text-blue-900 dark:bg-zinc-900/90 dark:border-blue-950 dark:text-blue-200',
  };

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-md animate-in slide-in-from-right-10 duration-350 transition-all ${bgStyles[toast.type]}`}
      role="alert"
    >
      {icons[toast.type]}
      <div className="flex-1 text-sm font-medium leading-tight">{toast.message}</div>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors p-0.5 rounded-lg shrink-0"
        aria-label="Close notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
