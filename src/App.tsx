import { useState } from 'react'

const commands = {
  universal: 'npx skills add goerll/varium --agent universal',
  'claude-code': 'npx skills add goerll/varium --agent claude-code',
} as const

type Agent = keyof typeof commands

export default function App() {
  const [agent, setAgent] = useState<Agent>('universal')

  return (
    <>
      <title>Varium - Skill-first UI variant generation</title>
      <meta
        name="description"
        content="Varium helps agents generate, compare, and keep high-quality UI design variants inside real codebases."
      />

      <main className="page-shell">
        <nav className="topbar" aria-label="Primary navigation">
          <a className="brand" href="/" aria-label="Varium home">
            <img src="/varium_icon.svg" alt="" />
          </a>
          <a className="nav-link" href="https://github.com/goerll/varium" aria-label="GitHub">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
          </a>
        </nav>

        <section
          aria-labelledby="hero-title"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 'calc(100svh - 118px)',
            padding: '72px 0 92px',
          }}
        >
          <p
            style={{
              margin: '0 0 18px',
              color: 'var(--green)',
              fontFamily: 'var(--mono)',
              fontSize: '13px',
            }}
          >
            Skill-first UI direction
          </p>

          <h1 id="hero-title" style={{ width: 'min(70vw, 720px)', margin: '0 0 22px', lineHeight: 0 }}>
            <img src="/varium_logo_text.svg" alt="Varium" style={{ display: 'block', width: '100%', height: 'auto' }} />
          </h1>

          <p
            style={{
              maxWidth: '52ch',
              margin: '0 0 40px',
              color: 'var(--muted)',
              fontSize: 'clamp(17px, 1.4vw, 24px)',
              lineHeight: 1.55,
              textAlign: 'center',
            }}
          >
            Generate multiple UI variants, review them in-browser, and keep the winner
          </p>

          <div
            style={{
              width: 'min(100%, 720px)',
              marginInline: 'auto',
              border: '1px solid var(--line)',
              borderRadius: '12px',
              background: 'var(--panel-strong)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                borderBottom: '1px solid var(--line)',
                background: 'rgba(0,0,0,0.08)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flex: 1,
                  overflow: 'hidden',
                }}
              >
                {(['universal', 'claude-code'] as Agent[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setAgent(key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      border: 'none',
                      borderRight: '1px solid var(--line)',
                      borderTop: agent === key ? '2px solid var(--green)' : '2px solid transparent',
                      background: agent === key ? 'var(--panel-strong)' : 'transparent',
                      color: agent === key ? 'var(--ink)' : 'var(--muted)',
                      fontFamily: 'var(--mono)',
                      fontSize: '11px',
                      cursor: 'pointer',
                      transition: 'background 150ms ease, color 150ms ease',
                      marginTop: agent === key ? '0' : '2px',
                    }}
                  >
                    {key === 'claude-code' ? 'Claude Code' : 'Universal'}
                  </button>
                ))}
                <span
                  style={{
                    padding: '10px 18px',
                    color: 'var(--muted)',
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    cursor: 'default',
                  }}
                >
                  +
                </span>
              </div>
              <span
                style={{
                  padding: '10px 18px',
                  color: 'var(--green)',
                  fontFamily: 'var(--mono)',
                  fontSize: '11px',
                  borderLeft: '1px solid var(--line)',
                }}
              >
                $ bash
              </span>
            </div>
            <code
              style={{
                display: 'block',
                padding: '22px 24px',
                color: 'var(--soft)',
                fontFamily: 'var(--mono)',
                fontSize: '15px',
                whiteSpace: 'nowrap',
                overflowX: 'auto',
              }}
            >
              {commands[agent]}
            </code>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '28px',
            }}
          >
            {['Codex', 'Claude Code', 'OpenCode'].map((signal) => (
              <span
                key={signal}
                style={{
                  padding: '6px 10px',
                  border: '1px solid var(--line)',
                  borderRadius: '6px',
                  color: 'var(--soft)',
                  fontFamily: 'var(--mono)',
                  fontSize: '12px',
                }}
              >
                {signal}
              </span>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
