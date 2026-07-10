import { useTranslation } from '../i18n/useTranslation'

export function GuidePage() {
  const { t } = useTranslation()

  const blocks = [
    { h: t.functions.guideWelcomeTitle, p: t.functions.guideWelcomeBody },
    { h: t.functions.guideDiaryTitle, p: t.functions.guideDiaryBody },
    { h: t.functions.guideRecipesTitle, p: t.functions.guideRecipesBody },
    { h: t.functions.guideShoppingTitle, p: t.functions.guideShoppingBody },
    { h: t.functions.guideProfileTitle, p: t.functions.guideProfileBody },
    { h: t.functions.guideProductsTitle, p: t.functions.guideProductsBody },
    { h: t.functions.guideOfflineTitle, p: t.functions.guideOfflineBody },
    { h: t.functions.guideSettingsTitle, p: t.functions.guideSettingsBody },
  ]

  return (
    <section className="pb-24">
      <h1 className="mb-6 text-2xl font-medium text-[var(--text-h)]">
        {t.functions.guide}
      </h1>

      <div className="space-y-4">
        {blocks.map((block) => (
          <div
            key={block.h}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <h2 className="mb-1 text-sm font-semibold text-[var(--text-h)]">
              {block.h}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text)]">
              {block.p}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
