import './MainContent.css'

export default function MainContent({ section }) {
  if (!section) return null

  return (
    <main className="main-content">
      <h1 className="main-title">{section.title}</h1>
      {section.subtitle && (
        <p className="main-subtitle">{section.subtitle}</p>
      )}
      <div className="main-body">
        {section.paragraphs?.map((p, i) => (
          <p key={i} className="main-p">{p}</p>
        ))}
        {section.bullets && (
          <ul className="main-list">
            {section.bullets.map((item, i) => (
              <li key={i}>
                {typeof item === 'string' ? (
                  item
                ) : (
                  <>
                    {item.label && <span className="op">{item.label}</span>}
                    {item.text}
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
        {section.subsections?.map((sub, i) => (
          <div key={i} className="main-subsection">
            <h2 className="main-h2">{sub.heading}</h2>
            {sub.paragraphs?.map((p, j) => (
              <p key={j} className="main-p">{p}</p>
            ))}
            {sub.bullets && (
              <ul className="main-list">
                {sub.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
            {sub.table && (
              <div className="main-table-wrap">
                <table className="main-table">
                  <thead>
                    <tr>
                      {sub.table.headers.map((h, k) => (
                        <th key={k}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sub.table.rows.map((row, k) => (
                      <tr key={k}>
                        {row.map((cell, l) => (
                          <td key={l}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}
