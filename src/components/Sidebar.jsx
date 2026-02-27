import { useMemo } from 'react'
import './Sidebar.css'

export default function Sidebar({ sections, activeId, onSelect, searchQuery, onSearchChange }) {
  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return sections
    const q = searchQuery.toLowerCase()
    return sections.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        (s.subtitle && s.subtitle.toLowerCase().includes(q))
    )
  }, [sections, searchQuery])

  return (
    <aside className="sidebar">
      <div className="sidebar-search">
        <span className="sidebar-search-icon">Q</span>
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="sidebar-search-input"
        />
      </div>
      <nav className="sidebar-nav">
        {filtered.map((section) => (
          <button
            key={section.id}
            type="button"
            className={`sidebar-item ${activeId === section.id ? 'active' : ''}`}
            onClick={() => onSelect(section.id)}
          >
            {section.title}
          </button>
        ))}
      </nav>
    </aside>
  )
}
