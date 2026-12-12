import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../hooks/useToast';
import type { ToastType } from '../types/hotel';

const TOAST_ICONS: Record<ToastType, typeof CheckCircle2> = {
  success: CheckCircle2,
  info: Info,
  warning: AlertCircle,
};

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();
  const { dictionary } = useLanguage();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-5 right-5 z-[70] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-3 sm:bottom-7 sm:right-7"
    >
      {toasts.map((toast) => {
        const Icon = TOAST_ICONS[toast.type];
        return (
          <div
            key={toast.id}
            role="status"
            className="modal-animate-in pointer-events-auto flex items-start gap-3 rounded-2xl border border-[#D4AF37]/80 bg-[#0A0A0A] px-4 py-3.5 text-[#F5F5F0] shadow-[0_18px_48px_rgba(0,0,0,0.65),0_0_24px_rgba(212,175,55,0.18)]"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#D4AF37]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              {toast.title && (
                <p className="font-serif text-sm font-medium text-[#E5C158]">
                  {toast.title}
                </p>
              )}
              <p className="mt-0.5 text-xs font-light leading-relaxed text-[#F5F5F0]/90">
                {toast.message}
              </p>
            </div>

            <button
              type="button"
              aria-label={dictionary.toasts.dismissAria}
              onClick={() => dismissToast(toast.id)}
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#9E9EA8] transition-colors hover:bg-white/10 hover:text-[#E5C158]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
