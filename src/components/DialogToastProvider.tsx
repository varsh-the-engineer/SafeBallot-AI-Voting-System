import React, { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, X, ShieldAlert } from 'lucide-react';

interface DialogConfig {
  title: string;
  message: string;
  type: 'confirm' | 'alert';
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface ToastConfig {
  id: string;
  message: string;
  type: 'success' | 'destructive' | 'warning' | 'info';
}

interface DialogToastContextType {
  showConfirm: (config: Omit<DialogConfig, 'type'>) => void;
  showAlert: (title: string, message: string) => void;
  showToast: (message: string, type?: ToastConfig['type']) => void;
}

const DialogToastContext = createContext<DialogToastContextType | undefined>(undefined);

export function useDialogToast() {
  const context = useContext(DialogToastContext);
  if (!context) {
    throw new Error('useDialogToast must be used within a DialogToastProvider');
  }
  return context;
}

// Global reference for simple import invocation if needed
let globalShowToast: (message: string, type?: ToastConfig['type']) => void = () => {};
let globalShowConfirm: (config: Omit<DialogConfig, 'type'>) => void = () => {};
let globalShowAlert: (title: string, message: string) => void = () => {};

export const apiToast = {
  success: (msg: string) => globalShowToast(msg, 'success'),
  error: (msg: string) => globalShowToast(msg, 'destructive'),
  warning: (msg: string) => globalShowToast(msg, 'warning'),
  info: (msg: string) => globalShowToast(msg, 'info'),
  confirm: (config: Omit<DialogConfig, 'type'>) => globalShowConfirm(config),
  alert: (title: string, message: string) => globalShowAlert(title, message)
};

export function DialogToastProvider({ children }: { children: React.ReactNode }) {
  const [dialog, setDialog] = useState<DialogConfig | null>(null);
  const [toasts, setToasts] = useState<ToastConfig[]>([]);

  // Setup global handlers
  useEffect(() => {
    globalShowToast = (message, type = 'success') => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts(prev => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 3500);
    };

    globalShowConfirm = (config) => {
      setDialog({ ...config, type: 'confirm' });
    };

    globalShowAlert = (title, message) => {
      setDialog({ title, message, type: 'alert' });
    };
  }, []);

  const showConfirm = (config: Omit<DialogConfig, 'type'>) => {
    setDialog({ ...config, type: 'confirm' });
  };

  const showAlert = (title: string, message: string) => {
    setDialog({ title, message, type: 'alert' });
  };

  const showToast = (message: string, type: ToastConfig['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const handleConfirm = () => {
    if (dialog?.onConfirm) {
      dialog.onConfirm();
    }
    setDialog(null);
  };

  const handleCancel = () => {
    if (dialog?.onCancel) {
      dialog.onCancel();
    }
    setDialog(null);
  };

  return (
    <DialogToastContext.Provider value={{ showConfirm, showAlert, showToast }}>
      {children}

      {/* Modern Dialog/Modal Backdrop */}
      <AnimatePresence>
        {dialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCancel}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0.1 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
            >
              {/* Top Banner Accent */}
              <div className={`h-2 ${dialog.title.toLowerCase().includes('reset') || dialog.title.toLowerCase().includes('remove') || dialog.title.toLowerCase().includes('disqualify') ? 'bg-rose-500' : 'bg-blue-500'}`} />

              <div className="p-6 space-y-4">
                {/* Header Icon + Title */}
                <div className="flex items-start space-x-3.5">
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    dialog.title.toLowerCase().includes('reset') || dialog.title.toLowerCase().includes('remove') || dialog.title.toLowerCase().includes('disqualify')
                      ? 'bg-rose-50 text-rose-600'
                      : 'bg-blue-50 text-blue-600'
                  }`}>
                    {dialog.title.toLowerCase().includes('reset') ? (
                      <ShieldAlert className="w-6 h-6" />
                    ) : (
                      <AlertTriangle className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight leading-snug uppercase font-sans">
                      {dialog.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-2 font-sans whitespace-pre-line">
                      {dialog.message}
                    </p>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100/80">
                  {dialog.type === 'confirm' ? (
                    <>
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-650 font-bold text-xs rounded-xl transition-all cursor-pointer font-sans"
                      >
                        {dialog.cancelText || 'Cancel'}
                      </button>
                      <button
                        onClick={handleConfirm}
                        className={`px-4 py-2 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md font-sans ${
                          dialog.title.toLowerCase().includes('reset') || dialog.title.toLowerCase().includes('remove') || dialog.title.toLowerCase().includes('disqualify')
                            ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/10'
                            : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/10'
                        }`}
                      >
                        {dialog.confirmText || 'Confirm'}
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={handleCancel}
                      className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md shadow-blue-650/10 font-sans"
                    >
                      OK
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Global Toasts List */}
      <div className="fixed top-6 right-6 z-50 flex flex-col space-y-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              className="pointer-events-auto flex items-center justify-between p-4 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-slate-100/80 space-x-3 shrink-0"
            >
              <div className="flex items-center space-x-2.5">
                {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                {toast.type === 'destructive' && <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0" />}
                {toast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />}
                {toast.type === 'info' && <Info className="w-5 h-5 text-blue-500 shrink-0" />}
                
                <span className="text-xs font-semibold text-slate-800 tracking-normal font-sans leading-snug">
                  {toast.message}
                </span>
              </div>
              <button
                onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                className="text-slate-400 hover:text-slate-650 p-1 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </DialogToastContext.Provider>
  );
}
