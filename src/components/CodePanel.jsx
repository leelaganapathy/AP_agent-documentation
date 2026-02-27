import { useState } from 'react'
import './CodePanel.css'
import { getCurlSnippet, getJsSnippet, getPythonSnippet, getCSharpSnippet } from '../utils/snippets'

function JsonSnippet({ data }) {
  if (data == null) return null
  const str = typeof data === 'string' ? data : JSON.stringify(data, null, 2)
  return <pre className="code-json">{str}</pre>
}

const TABS = [
  { id: 'request', label: 'Request' },
  { id: 'curl', label: 'curl' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
  { id: 'csharp', label: 'C#' },
]

export default function CodePanel({ section }) {
  const code = section?.code
  const [activeTab, setActiveTab] = useState('request')

  if (!code) {
    return (
      <div className="code-panel">
        <div className="code-panel-placeholder">
          Select a section to view request/response examples.
        </div>
      </div>
    )
  }

  const hasSnippets = code.method && code.url
  const curl = hasSnippets ? getCurlSnippet(code) : ''
  const js = hasSnippets ? getJsSnippet(code) : ''
  const python = hasSnippets ? getPythonSnippet(code) : ''
  const csharp = hasSnippets ? getCSharpSnippet(code) : ''

  return (
    <div className="code-panel">
      {hasSnippets && (
        <div className="code-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`code-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'request' && (
        <>
          <div className="code-block">
            {code.method && code.url && (
              <div className="code-request-line">
                <span className="code-method">{code.method}</span>{' '}
                <span className="code-url">{code.url}</span>
              </div>
            )}
            {code.headers?.length > 0 && (
              <>
                <div className="code-label">REQUEST HEADERS</div>
                {code.headers.map((h, i) => (
                  <div key={i} className="code-line">
                    {h}
                  </div>
                ))}
              </>
            )}
            {code.bodyLabel && (
              <>
                <div className="code-label">{code.bodyLabel}</div>
                <JsonSnippet data={code.body} />
              </>
            )}
          </div>
          {code.responseLabel && (
            <div className="code-block">
              <div className="code-label">{code.responseLabel}</div>
              <JsonSnippet data={code.response} />
            </div>
          )}
        </>
      )}

      {activeTab === 'curl' && curl && (
        <div className="code-block">
          <div className="code-label">curl</div>
          <pre className="code-json">{curl}</pre>
        </div>
      )}

      {activeTab === 'javascript' && js && (
        <div className="code-block">
          <div className="code-label">JavaScript</div>
          <pre className="code-json">{js}</pre>
        </div>
      )}

      {activeTab === 'python' && python && (
        <div className="code-block">
          <div className="code-label">Python</div>
          <pre className="code-json">{python}</pre>
        </div>
      )}

      {activeTab === 'csharp' && csharp && (
        <div className="code-block">
          <div className="code-label">C#</div>
          <pre className="code-json">{csharp}</pre>
        </div>
      )}
    </div>
  )
}
