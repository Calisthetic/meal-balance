import type { ReactNode } from 'react'
import type { TabId } from '../../types/navigation'
import { BottomNav } from './BottomNav'
import { AddButton } from '../AddButton'

type Props = {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  children: ReactNode
  fabVisible: boolean
  fabLabel: string
  onFabClick: () => void
}

export function AppLayout({ activeTab, onTabChange, children, fabVisible, fabLabel, onFabClick }: Props) {
  return (
    <div className="flex min-h-svh flex-col bg-[var(--bg)]">
      <main className="mx-auto w-full max-w-lg flex-1 px-4 pb-24 pt-4">
        {children}
      </main>
      {fabVisible && <AddButton label={fabLabel} onClick={onFabClick} />}
      <BottomNav activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  )
}