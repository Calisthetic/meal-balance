import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { QuestionIcon } from './icons/CommonIcons'

interface HelpTooltipProps {
  /** Tooltip content. Only the content changes between usages. */
  content: ReactNode
  /** Accessible label for the trigger button */
  ariaLabel?: string
}

type Coords = { top: number; left: number; placement: 'top' | 'bottom' }

const TOOLTIP_WIDTH = 256 // w-64
const GAP = 8

/**
 * Question-mark trigger that shows a tooltip on hover/focus.
 * The tooltip is positioned relative to the trigger using its bounding rect,
 * clamped to the viewport so it never overflows the screen edges, and flips
 * below the trigger when there is not enough space above.
 */
export function HelpTooltip({ content, ariaLabel }: HelpTooltipProps) {
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState<Coords>({ top: 0, left: 0, placement: 'top' })
  const triggerRef = useRef<HTMLButtonElement>(null)
  const tooltipRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !tooltipRef.current) return

    const trigger = triggerRef.current.getBoundingClientRect()
    const tooltipHeight = tooltipRef.current.offsetHeight
    const vw = window.innerWidth
    const vh = window.innerHeight

    // Prefer above the trigger; flip below if not enough space.
    let placement: 'top' | 'bottom' = 'top'
    let top = trigger.top - tooltipHeight - GAP
    if (top < 4) {
      placement = 'bottom'
      top = trigger.bottom + GAP
      if (top + tooltipHeight > vh - 4) {
        // Not enough space either way: center vertically within viewport.
        top = Math.max(4, Math.min(vh - tooltipHeight - 4, (vh - tooltipHeight) / 2))
      }
    }

    // Horizontal: center on trigger, then clamp to viewport.
    let left = trigger.left + trigger.width / 2 - TOOLTIP_WIDTH / 2
    left = Math.max(8, Math.min(left, vw - TOOLTIP_WIDTH - 8))

    setCoords({ top, left, placement })
  }, [open])

  const show = () => setOpen(true)
  const hide = () => setOpen(false)

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        ref={triggerRef}
        aria-label={ariaLabel}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        className="text-[var(--text)] hover:text-[var(--accent)] transition-colors"
      >
        <QuestionIcon className="h-4 w-4" />
      </button>

      {open && (
        <span
          ref={tooltipRef}
          role="tooltip"
          className="fixed z-[70] w-64 max-w-[calc(100vw-1rem)] rounded-lg bg-[var(--surface)] p-3 text-xs leading-relaxed text-[var(--text)] shadow-xl border border-[var(--border)]"
          style={{ top: coords.top, left: coords.left }}
        >
          {content}
        </span>
      )}
    </span>
  )
}