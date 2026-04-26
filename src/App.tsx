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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.113.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.236 1.911 1.236 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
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
