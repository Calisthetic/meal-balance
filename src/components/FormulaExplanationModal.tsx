import { XIcon, QuestionIcon } from './icons/CommonIcons'

interface FormulaExplanationModalProps {
  open: boolean
  onClose: () => void
}

export function FormulaExplanationModal({ open, onClose }: FormulaExplanationModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity duration-300"
        onClick={onClose}
      />
      {/* Modal Content */}
      <div className="relative w-full max-w-lg rounded-t-2xl bg-[var(--bg)] p-6 shadow-xl sm:rounded-2xl transition-all duration-300 ease-out animate-in fade-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 sm:zoom-in-95 max-h-[80vh] overflow-y-auto">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QuestionIcon className="h-5 w-5 text-[var(--accent)]" />
            <h2 className="text-lg font-medium text-[var(--text-h)]">
              Формулы расчета
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[var(--text)] hover:text-[var(--text-h)] transition-colors"
          >
            <XIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-6">
          {/* BMI */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-[var(--text-h)]">
              Индекс массы тела (BMI)
            </h3>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              BMI = Вес (кг) / (Рост (м))²
            </div>
          </div>

          {/* BMR */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-[var(--text-h)]">
              Базовый обмен веществ (BMR)
            </h3>
            <p className="mb-2 text-xs text-[var(--text)]">
              Уравнение Миффлина-Сан Жеора (если не указан процент жира):
            </p>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              Для мужчин: BMR = 10 * Вес + 6.25 * Рост - 5 * Возраст + 5
              <br />
              Для женщин: BMR = 10 * Вес + 6.25 * Рост - 5 * Возраст - 161
            </div>
            <p className="mt-3 mb-2 text-xs text-[var(--text)]">
              Уравнение Кэтч-МакАрдл (если указан процент жира):
            </p>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              BMR = 370 + 21.6 * Сухая масса тела (кг)
              <br />
              Сухая масса тела = Вес * (1 - Процент жира / 100)
            </div>
          </div>

          {/* Maintenance Calories */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-[var(--text-h)]">
              Поддерживающая калорийность
            </h3>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              Поддерживающая = BMR * Коэффициент активности
            </div>
            <div className="mt-2 space-y-1">
              <p className="text-xs text-[var(--text)]">
                Коэффициенты активности:
              </p>
              <ul className="text-xs text-[var(--text)] space-y-1 pl-4">
                <li>Сидячий образ жизни: ×1.2</li>
                <li>Легкая активность: ×1.375</li>
                <li>Умеренная активность: ×1.55</li>
                <li>Высокая активность: ×1.725</li>
                <li>Очень высокая активность: ×1.9</li>
              </ul>
            </div>
          </div>

          {/* Target Calories */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-[var(--text-h)]">
              Целевая калорийность
            </h3>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              Набор массы: Поддерживающая + 300
              <br />
              Поддержание: Поддерживающая
              <br />
              Похудение с сохранением мышц: Поддерживающая - 250
              <br />
              Агрессивное похудение: Поддерживающая - 500
            </div>
          </div>

          {/* Macros */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-[var(--text-h)]">
              Макронутриенты (БЖУ)
            </h3>
            <p className="mb-2 text-xs text-[var(--text)]">
              Белки (если указан процент жира):
            </p>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              Набор/поддержание: 1.8-2.0 г * Сухая масса тела
              <br />
              Похудение: 2.4 г * Сухая масса тела
            </div>
            <p className="mt-3 mb-2 text-xs text-[var(--text)]">
              Белки (если не указан процент жира):
            </p>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              Набор/поддержание: 1.8-2.0 г * Вес
              <br />
              Похудение: 2.2 г * Вес
            </div>
            <p className="mt-3 mb-2 text-xs text-[var(--text)]">
              Жиры:
            </p>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              Жиры (г) = (Целевая калорийность * Процент жиров) / 9
              <br />
              Процент жиров: 25-30% от целевой калорийности
            </div>
            <p className="mt-3 mb-2 text-xs text-[var(--text)]">
              Углеводы:
            </p>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-mono text-[var(--text-h)]">
              Углеводы (г) = (Целевая калорийность - Белки*4 - Жиры*9) / 4
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
