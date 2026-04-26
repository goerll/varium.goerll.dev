import { useState } from 'react'

const commands = {
  universal: 'npx skills add goerll/varium --agent universal',
  'claude-code': 'npx skills add goerll/varium --agent claude-code',
} as const

type Agent = keyof typeof commands

const steps = [
  {
    title: 'Ask for a section',
    body: 'Varium starts from the agent task you already wrote, then frames the shared product intention before design work begins.',
  },
  {
    title: 'Generate directions',
    body: 'The skill pushes the agent to produce distinct UI strategies instead of near-duplicate skins.',
  },
  {
    title: 'Review in browser',
    body: 'A temporary picker lets you compare variants in the real page, choose one, and remove the review state.',
  },
] as const

const signals = ['Codex', 'Claude Code', 'OpenCode'] as const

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
            <span>varium</span>
          </a>
          <a className="nav-link" href="https://github.com/goerll/varium">
            GitHub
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
                    {agent === key && (
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: 'var(--green)',
                          opacity: 0.8,
                        }}
                      />
                    )}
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

        <section className="flow" aria-labelledby="flow-title">
          <div>
            <p className="section-label">How it works</p>
            <h2 id="flow-title">A temporary review layer for real implementation work.</h2>
          </div>

          <div className="steps">
            {steps.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="compatibility" aria-label="Compatibility">
          <p>Framework-aware assets for</p>
          <div className="signal-list">
            {signals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
