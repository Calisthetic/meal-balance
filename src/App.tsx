import { createContext, useContext, useState, type ReactNode } from 'react'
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

type FabState = {
  visible: boolean
  label: string
  onClick: () => void
}

const FabContext = createContext<{
  fab: FabState
  setFab: (state: FabState) => void
}>({
  fab: { visible: false, label: '', onClick: () => {} },
  setFab: () => {},
})

export function useFab() {
  return useContext(FabContext)
}

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('diary')
  const [prevTab, setPrevTab] = useState<TabId | null>(null)
  const [fabState, setFabState] = useState<FabState>({ visible: false, label: '', onClick: () => {} })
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
    <FabContext.Provider value={{ fab: fabState, setFab: setFabState }}>
      <AppLayout
        activeTab={activeTab}
        onTabChange={handleTabChange}
        fabVisible={fabState.visible}
        fabLabel={fabState.label}
        onFabClick={fabState.onClick}
      >
        <div
          className="w-full"
          style={{
            animation: `slide${direction === 1 ? 'InRight' : 'InLeft'} 250ms ease-out`,
          }}
        >
          <Page />
        </div>
      </AppLayout>
    </FabContext.Provider>
  )
}

export default App