import { useEffect, useState } from 'react'
import { CloseIcon } from '../icons/CommonIcons'
import { useTranslation } from '../../i18n/useTranslation'
import {
  emptyRecipeDraft,
  type RecipeDraft,
} from '../../types/recipe'

const TOTAL_STEPS = 4

type Props = {
  open: boolean
  onClose: () => void
}

export function CreateRecipeModal({ open, onClose }: Props) {
  const { t } = useTranslation()
  const [step, setStep] = useState(1)
  const [draft, setDraft] = useState<RecipeDraft>(emptyRecipeDraft)

  useEffect(() => {
    if (!open) return
    setStep(1)
    setDraft(emptyRecipeDraft())
  }, [open])

  if (!open) return null

  const stepLabels = [
    t.createRecipe.stepName,
    t.createRecipe.stepTags,
    t.createRecipe.stepIngredients,
    t.createRecipe.stepInstructions,
  ]

  const handleClose = () => {
    onClose()
  }

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1))
  }

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1)
      return
    }

    console.log('New recipe:', draft)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center"
      onClick={handleClose}
      role="presentation"
    >
      <div
        className="flex max-h-[90svh] w-full max-w-lg flex-col rounded-t-2xl bg-[var(--bg)] sm:rounded-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-recipe-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
          <h2
            id="create-recipe-title"
            className="text-lg font-medium text-[var(--text-h)]"
          >
            {t.createRecipe.title}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.createRecipe.close}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text)] transition-colors hover:bg-[var(--accent-bg)] hover:text-[var(--text-h)]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        <div className="flex gap-1 px-4 pt-3">
          {stepLabels.map((label, index) => {
            const stepNumber = index + 1
            const isActive = step === stepNumber
            const isDone = step > stepNumber
            return (
              <div key={label} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                    isActive || isDone
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--border)] text-[var(--text)]'
                  }`}
                >
                  {stepNumber}
                </div>
                <span
                  className={`truncate text-[10px] ${
                    isActive ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                  }`}
                >
                  {label}
                </span>
              </div>
            )
          })}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {step === 1 && (
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.createRecipe.nameLabel}
              </span>
              <input
                type="text"
                value={draft.name}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder={t.createRecipe.namePlaceholder}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
                autoFocus
              />
            </label>
          )}

          {step === 2 && (
            <p className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center text-sm text-[var(--text)]">
              {t.createRecipe.tagsPlaceholder}
            </p>
          )}

          {step === 3 && (
            <p className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center text-sm text-[var(--text)]">
              {t.createRecipe.ingredientsPlaceholder}
            </p>
          )}

          {step === 4 && (
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--text-h)]">
                {t.createRecipe.instructionsLabel}
              </span>
              <textarea
                value={draft.instructions}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    instructions: e.target.value,
                  }))
                }
                placeholder={t.createRecipe.instructionsPlaceholder}
                rows={8}
                className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </label>
          )}
        </div>

        <footer className="flex gap-3 border-t border-[var(--border)] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className="flex-1 rounded-lg border border-[var(--border)] py-2.5 text-sm font-medium text-[var(--text-h)] transition-colors enabled:hover:border-[var(--accent)] enabled:hover:text-[var(--accent)] disabled:opacity-40"
          >
            {t.createRecipe.back}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex-1 rounded-lg bg-[var(--accent)] py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            {step === TOTAL_STEPS ? t.createRecipe.finish : t.createRecipe.next}
          </button>
        </footer>
      </div>
    </div>
  )
}
