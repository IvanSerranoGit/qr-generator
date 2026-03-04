import { useState } from 'react'
import Header from './components/layout/Header'
import TabNav from './components/layout/TabNav'
import SingleQRTab from './components/single/SingleQRTab'
import BatchQRTab from './components/batch/BatchQRTab'

export default function App() {
  const [activeTab, setActiveTab] = useState('single')

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'single' ? <SingleQRTab /> : <BatchQRTab />}
      </main>
    </div>
  )
}
