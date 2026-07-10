import { PlusIcon } from './icons/CommonIcons'

interface AddButtonProps {
  /** Accessible label / aria-label for the button */
  label: string
  /** Called when the button is pressed */
  onClick: () => void
}

/**
 * Floating action button (FAB) used to open "add" flows across the app.
 * Rendered fixed above the bottom navigation, aligned to the right edge.
 */
export function AddButton({ label, onClick }: AddButtonProps) {
  return (
    <div className="fixed right-0 left-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-40 pointer-events-none">
      <div className="mx-auto max-w-lg flex justify-end pr-4">
        <button
          type="button"
          aria-label={label}
          onClick={onClick}
          className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <PlusIcon className="h-7 w-7" />
        </button>
      </div>
    </div>
  )
}