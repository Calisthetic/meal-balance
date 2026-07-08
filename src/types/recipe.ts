export type RecipeDraft = {
  name: string
  tags: string[]
  ingredients: unknown[]
  instructions: string
}

export const emptyRecipeDraft = (): RecipeDraft => ({
  name: '',
  tags: [],
  ingredients: [],
  instructions: '',
})
