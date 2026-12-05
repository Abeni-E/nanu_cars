import {AlertTriangle} from 'lucide-react';
import type {Car} from '../../types/database';

interface DeleteConfirmModalProps {
  car: Car | null;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  car,
  deleting,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  if (!car) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="w-full max-w-md bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[var(--color-amber-tint)] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-[var(--color-amber-text)]" aria-hidden="true" />
          </div>
          <div>
            <h2 id="delete-modal-title" className="text-base font-bold text-[var(--color-ink)]">
              Delete Vehicle Permanently?
            </h2>
            <p className="mt-1.5 text-sm text-[var(--color-muted)] leading-relaxed">
              Are you sure you want to permanently remove the{' '}
              <span className="font-semibold text-[var(--color-ink)]">
                {car.year} {car.make} {car.model}
              </span>
              ? This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            disabled={deleting}
            onClick={onCancel}
            className="btn-pop px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-cloudy)] text-sm font-semibold text-[var(--color-ink)]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleting}
            onClick={onConfirm}
            className="btn-pop px-4 py-2 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] disabled:opacity-60 text-[var(--color-ink)] text-sm font-bold"
          >
            {deleting ? 'Deleting...' : 'Delete Vehicle'}
          </button>
        </div>
      </div>
    </div>
  );
}
