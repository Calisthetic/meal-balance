import { useState, useMemo } from 'react'
import { QuestionIcon } from '../components/icons/CommonIcons'
import { FormulaExplanationModal } from '../components/FormulaExplanationModal'
import { useTranslation } from '../i18n/useTranslation'

type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'high' | 'veryHigh'
type Goal = 'gain' | 'maintain' | 'loseAggressive' | 'loseMaintainMuscle'
type Gender = 'male' | 'female'

export function ProfilePage() {
  const { t } = useTranslation()

  const [name, setName] = useState('')
  const [age, setAge] = useState<number | ''>('')
  const [weight, setWeight] = useState<number | ''>('')
  const [height, setHeight] = useState<number | ''>('')
  const [gender, setGender] = useState<Gender>('male')
  const [bodyFat, setBodyFat] = useState<number | ''>('')
  const [activity, setActivity] = useState<ActivityLevel>('sedentary')
  const [goal, setGoal] = useState<Goal>('maintain')
  const [showTooltip, setShowTooltip] = useState<string | null>(null)
  const [showFormulaModal, setShowFormulaModal] = useState(false)

  const activityMultipliers: Record<ActivityLevel, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    high: 1.725,
    veryHigh: 1.9,
  }

  const activityDescriptions: Record<ActivityLevel, string> = {
    sedentary: t.profile.activitySedentaryDesc,
    light: t.profile.activityLightDesc,
    moderate: t.profile.activityModerateDesc,
    high: t.profile.activityHighDesc,
    veryHigh: t.profile.activityVeryHighDesc,
  }

  const calculations = useMemo(() => {
    if (!age || !weight || !height) {
      return {
        bmi: null,
        bmr: null,
        maintenance: null,
        targetCalories: null,
        protein: null,
        fat: null,
        carbs: null,
      }
    }

    const heightInMeters = height / 100
    const bmi = weight / (heightInMeters * heightInMeters)

    let bmr = 10 * weight + 6.25 * height - 5 * age
    bmr += gender === 'male' ? 5 : -161

    if (bodyFat && bodyFat > 0 && bodyFat < 100) {
      const lbm = weight * (1 - bodyFat / 100)
      bmr = 370 + 21.6 * lbm
    }

    const maintenance = bmr * activityMultipliers[activity]

    let targetCalories: number
    switch (goal) {
      case 'gain':
        targetCalories = maintenance + 300
        break
      case 'loseAggressive':
        targetCalories = maintenance - 500
        break
      case 'loseMaintainMuscle':
        targetCalories = maintenance - 250
        break
      default:
        targetCalories = maintenance
    }

    let proteinGrams: number
    if (bodyFat && bodyFat > 0 && bodyFat < 100) {
      const lbm = weight * (1 - bodyFat / 100)
      if (goal === 'loseAggressive' || goal === 'loseMaintainMuscle') {
        proteinGrams = lbm * 2.4
      } else if (goal === 'gain') {
        proteinGrams = lbm * 2.0
      } else {
        proteinGrams = lbm * 1.8
      }
    } else {
      if (goal === 'loseAggressive' || goal === 'loseMaintainMuscle') {
        proteinGrams = weight * 2.2
      } else if (goal === 'gain') {
        proteinGrams = weight * 2.0
      } else {
        proteinGrams = weight * 1.8
      }
    }

    const proteinCalories = proteinGrams * 4

    let fatPercentage: number
    switch (goal) {
      case 'gain':
        fatPercentage = 0.3
        break
      case 'loseAggressive':
        fatPercentage = 0.25
        break
      case 'loseMaintainMuscle':
        fatPercentage = 0.3
        break
      default:
        fatPercentage = 0.28
    }
    const fatCalories = targetCalories * fatPercentage
    const fatGrams = fatCalories / 9

    const remainingCalories = targetCalories - proteinCalories - fatCalories
    const carbsGrams = remainingCalories / 4

    return {
      bmi: Math.round(bmi * 10) / 10,
      bmr: Math.round(bmr),
      maintenance: Math.round(maintenance),
      targetCalories: Math.round(targetCalories),
      protein: Math.round(proteinGrams),
      fat: Math.round(fatGrams),
      carbs: Math.max(0, Math.round(carbsGrams)),
    }
  }, [age, weight, height, gender, bodyFat, activity, goal, t])

  const Tooltip = ({ id, text }: { id: string; text: string }) => (
    <div className="relative inline-block">
      <button
        type="button"
        onMouseEnter={() => setShowTooltip(id)}
        onMouseLeave={() => setShowTooltip(null)}
        onFocus={() => setShowTooltip(id)}
        onBlur={() => setShowTooltip(null)}
        className="text-[var(--text)] hover:text-[var(--accent)] transition-colors"
      >
        <QuestionIcon className="h-4 w-4" />
      </button>
      {showTooltip === id && (
        <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 z-50 w-64 rounded-lg bg-[var(--surface)] p-3 text-xs text-[var(--text)] shadow-xl border border-[var(--border)]">
          {text}
        </div>
      )}
    </div>
  )

  return (
    <section className="pb-24">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium text-[var(--text-h)]">
          {t.profile.title}
        </h1>
        <button
          type="button"
          onClick={() => setShowFormulaModal(true)}
          className="text-[var(--accent)] hover:opacity-80 transition-opacity"
        >
          <QuestionIcon className="h-6 w-6" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
            {t.profile.name}
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.profile.namePlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.profile.age}
            </label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
              placeholder={t.profile.agePlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.profile.gender}
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none focus:border-[var(--accent)]"
            >
              <option value="male">{t.profile.genderMale}</option>
              <option value="female">{t.profile.genderFemale}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.profile.weight}
            </label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value ? Number(e.target.value) : '')}
              placeholder={t.profile.weightPlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
              {t.profile.height}
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value ? Number(e.target.value) : '')}
              placeholder={t.profile.heightPlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
            {t.profile.bodyFat}
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="100"
            value={bodyFat}
            onChange={(e) => setBodyFat(e.target.value ? Number(e.target.value) : '')}
            placeholder={t.profile.bodyFatPlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
            {t.profile.activity}
          </label>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value as ActivityLevel)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none focus:border-[var(--accent)]"
          >
            <option value="sedentary">{t.profile.activitySedentary}</option>
            <option value="light">{t.profile.activityLight}</option>
            <option value="moderate">{t.profile.activityModerate}</option>
            <option value="high">{t.profile.activityHigh}</option>
            <option value="veryHigh">{t.profile.activityVeryHigh}</option>
          </select>
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-[var(--text)]">
              {activityDescriptions[activity]}
            </p>
            <span className="text-xs font-medium text-[var(--accent)] bg-[var(--accent-bg)] px-2 py-0.5 rounded-full">
              ×{activityMultipliers[activity]}
            </span>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--text-h)]">
            {t.profile.goal}
          </label>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value as Goal)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-h)] outline-none focus:border-[var(--accent)]"
          >
            <option value="gain">{t.profile.goalGain}</option>
            <option value="maintain">{t.profile.goalMaintain}</option>
            <option value="loseMaintainMuscle">{t.profile.goalLoseMaintainMuscle}</option>
            <option value="loseAggressive">{t.profile.goalLoseAggressive}</option>
          </select>
        </div>
      </div>

      {calculations.bmi !== null && (
        <div className="mt-6 space-y-3">
          <div className="grid grid-cols-4 gap-2">
            <div className="rounded-lg bg-[var(--surface)] p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="text-xs font-medium text-[var(--text-h)]">
                  {t.profile.bmi}
                </span>
                <Tooltip id="bmi" text={t.profile.bmiHelp} />
              </div>
              <div className="text-lg font-bold text-[var(--text-h)]">
                {calculations.bmi}
              </div>
            </div>
            <div className="rounded-lg bg-[var(--surface)] p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="text-xs font-medium text-[var(--text-h)]">
                  {t.profile.bmr}
                </span>
                <Tooltip id="bmr" text={t.profile.bmrHelp} />
              </div>
              <div className="text-lg font-bold text-[var(--text-h)]">
                {calculations.bmr}
              </div>
            </div>
            <div className="rounded-lg bg-[var(--surface)] p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="text-xs font-medium text-[var(--text-h)]">
                  {t.profile.maintenance}
                </span>
                <Tooltip id="maintenance" text={t.profile.maintenanceHelp} />
              </div>
              <div className="text-lg font-bold text-[var(--text-h)]">
                {calculations.maintenance}
              </div>
            </div>
            <div className="rounded-lg bg-[var(--accent-bg)] border border-[var(--accent)] p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="text-xs font-medium text-[var(--accent)]">
                  {t.profile.target}
                </span>
                <Tooltip id="target" text={t.profile.targetHelp} />
              </div>
              <div className="text-lg font-bold text-[var(--accent)]">
                {calculations.targetCalories}
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-[var(--surface)] p-4">
            <div className="flex items-center gap-1 mb-3">
              <span className="text-sm font-medium text-[var(--text-h)]">
                {t.profile.macros}
              </span>
              <Tooltip id="macros" text={t.profile.macrosHelp} />
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-[var(--text)]">{t.profile.protein}</div>
                <div className="text-lg font-bold text-[var(--text-h)]">
                  {calculations.protein}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text)]">{t.profile.fat}</div>
                <div className="text-lg font-bold text-[var(--text-h)]">
                  {calculations.fat}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text)]">{t.profile.carbs}</div>
                <div className="text-lg font-bold text-[var(--text-h)]">
                  {calculations.carbs}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => console.log('Saving profile...')}
        className="mt-6 w-full rounded-lg bg-[var(--accent-bg)] border border-[var(--accent)] text-[var(--accent)] px-4 py-3 text-sm font-medium transition-colors hover:opacity-80"
      >
        {t.profile.save}
      </button>

      <FormulaExplanationModal
        open={showFormulaModal}
        onClose={() => setShowFormulaModal(false)}
      />
    </section>
  )
}
