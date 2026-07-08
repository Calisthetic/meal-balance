import { useState } from 'react'
import { AppLayout } from './components/layout/AppLayout'
import { DiaryPage } from './pages/DiaryPage'
import { RecipesPage } from './pages/RecipesPage'
import { ShoppingPage } from './pages/ShoppingPage'
import { FunctionsPage } from './pages/FunctionsPage'
import type { TabId } from './types/navigation'

const pages = {
  diary: DiaryPage,
  recipes: RecipesPage,
  shopping: ShoppingPage,
  functions: FunctionsPage,
} as const

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('diary')
  const [prevTab, setPrevTab] = useState<TabId | null>(null)
  const Page = pages[activeTab]

  const handleTabChange = (newTab: TabId) => {
    setPrevTab(activeTab)
    setActiveTab(newTab)
  }

  // Determine direction
  const tabOrder: TabId[] = ['diary', 'recipes', 'shopping', 'functions']
  const currentIndex = tabOrder.indexOf(activeTab)
  const prevIndex = prevTab ? tabOrder.indexOf(prevTab) : -1
  const direction = currentIndex > prevIndex ? 1 : -1

  return (
    <AppLayout activeTab={activeTab} onTabChange={handleTabChange}>
      <div
        className="w-full"
        style={{
          animation: `slide${direction === 1 ? 'InRight' : 'InLeft'} 300ms ease-out`,
        }}
      >
        <Page />
      </div>
    </AppLayout>
  )
}

export default App
