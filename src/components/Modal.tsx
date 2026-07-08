import { type ReactNode } from 'react'
import { XIcon } from './icons/CommonIcons'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity duration-500"
        onClick={onClose}
      />
      {/* Modal Content */}
      <div className="relative w-full max-w-lg rounded-t-2xl bg-[var(--bg)] p-6 shadow-xl sm:rounded-2xl transition-all duration-500 ease-out animate-in fade-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 sm:zoom-in-95">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-[var(--text-h)]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[var(--text)] hover:text-[var(--text-h)] transition-colors"
          >
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}
