import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import CodePanel from './components/CodePanel'
import { sections } from './data/sections'

function App() {
  const [activeId, setActiveId] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')

  const activeSection = sections.find((s) => s.id === activeId) || sections[0]

  return (
    <div className="app">
      <Header />
      <div className="app-body">
        <Sidebar
          sections={sections}
          activeId={activeId}
          onSelect={setActiveId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <MainContent section={activeSection} />
        <CodePanel section={activeSection} />
      </div>
    </div>
  )
}

export default App
