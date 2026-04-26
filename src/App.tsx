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

        <section className="demo" aria-labelledby="demo-title">
          <div className="demo-header">
            <p className="section-label">See it in action</p>
            <h2 id="demo-title">Agents generate, you review, you keep.</h2>
          </div>

          <div className="demo-flow">
            {/* OpenCode Terminal */}
            <div className="demo-terminal">
              <div className="demo-terminal-bar">
                <span>OpenCode</span>
              </div>
              <div className="demo-terminal-body">
                <div className="demo-msg user">
                  <span className="demo-role">user</span>
                  <p>create a hero section for my landing page</p>
                </div>
                <div className="demo-msg assistant">
                  <span className="demo-role">assistant</span>
                  <p>
                    I'll use the <code>varium</code> skill to generate multiple
                    hero variants for you to review and choose from.
                  </p>
                </div>
                <div className="demo-msg assistant">
                  <span className="demo-role">assistant</span>
                  <p>Generating 4 distinct hero variants...</p>
                </div>
                <div className="demo-msg tool">
                  <span className="demo-role">tool</span>
                  <p>Varium created 4 variants: Focal Command, Editorial Split, Quiet Centered, Bold Minimal</p>
                </div>
                <div className="demo-msg assistant">
                  <span className="demo-role">assistant</span>
                  <p>Done. Which hero variant would you like to keep?</p>
                </div>
              </div>
            </div>

            <div className="demo-arrow">&#8594;</div>

            {/* Mock Website with Picker */}
            <div className="demo-website">
              <div className="demo-website-bar">
                <span>acme-design.io</span>
              </div>
              <div className="demo-website-body">
                <div className="demo-hero-preview">
                  <div className="demo-hero-label">Feature Grid</div>
                  <div className="demo-hero-content" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginTop: '8px' }}>
                    <div style={{ padding: '12px', border: '1px solid var(--line)', borderRadius: '8px' }}>
                      <p style={{ margin: '0 0 6px', color: 'var(--ink)', fontSize: '13px', fontWeight: 600 }}>Fast</p>
                      <p style={{ margin: 0, color: 'var(--muted)', fontSize: '11px' }}>Built for speed</p>
                    </div>
                    <div style={{ padding: '12px', border: '1px solid var(--line)', borderRadius: '8px' }}>
                      <p style={{ margin: '0 0 6px', color: 'var(--ink)', fontSize: '13px', fontWeight: 600 }}>Simple</p>
                      <p style={{ margin: 0, color: 'var(--muted)', fontSize: '11px' }}>Easy to use</p>
                    </div>
                    <div style={{ padding: '12px', border: '1px solid var(--line)', borderRadius: '8px' }}>
                      <p style={{ margin: '0 0 6px', color: 'var(--ink)', fontSize: '13px', fontWeight: 600 }}>Reliable</p>
                      <p style={{ margin: 0, color: 'var(--muted)', fontSize: '11px' }}>Always works</p>
                    </div>
                  </div>
                </div>

                {/* Simulated Varium Picker */}
                <div className="demo-picker">
                  <div className="demo-picker-pill">
                    <button className="demo-picker-arrow">&#8249;</button>
                    <div className="demo-picker-divider" />
                    <button className="demo-picker-label">
                      <span className="demo-picker-title">Focal Command</span>
                      <span className="demo-picker-counter">1 / 4</span>
                    </button>
                    <div className="demo-picker-divider" />
                    <button className="demo-picker-arrow">&#8250;</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
