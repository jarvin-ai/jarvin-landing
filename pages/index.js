import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>JARVIN-VINCI | AI Strategy System</title>
        <meta name="description" content="JARVIN-VINCI: Sistema de IA Estratégico com Memória Persistente" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0B0F19 0%, #1a1f2e 100%)',
        color: '#e2e8f0',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <div style={{
          textAlign: 'center',
          maxWidth: '800px'
        }}>
          <h1 style={{
            fontSize: '4rem',
            marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, #8B5CF6 0%, #10B981 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 800
          }}>
            🧬 JARVIN-VINCI
          </h1>
          
          <p style={{
            fontSize: '1.5rem',
            color: '#94a3b8',
            marginBottom: '2rem'
          }}>
            Sistema de IA Estratégico com Memória Persistente
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3rem'
          }}>
            <div style={{
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '12px',
              padding: '1.5rem'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🧠</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>JARVIN (Mac 01)</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>O Strategist - Planeja, orquestra, decide</p>
            </div>

            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '12px',
              padding: '1.5rem'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🛠️</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>VINCI (Mac 02)</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>O Executor - Constrói, testa, valida</p>
            </div>
          </div>

          <div style={{
            background: 'rgba(30, 41, 59, 0.5)',
            border: '1px solid rgba(148, 163, 184, 0.1)',
            borderRadius: '12px',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>⚡ Capacidades</h2>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              textAlign: 'left'
            }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#10B981' }}>✓</span> Memória Persistente
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#10B981' }}>✓</span> WhatsApp Integration
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#10B981' }}>✓</span> Claude Opus 4.8
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#10B981' }}>✓</span> Kanban Dashboard
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#10B981' }}>✓</span> Proactive Reporting
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#10B981' }}>✓</span> Playbook System
              </li>
            </ul>
          </div>

          <p style={{
            color: '#64748b',
            fontSize: '0.9rem'
          }}>
            "Mente e mão. Jarvin planeja, Vinci executa. Quando um cai, o outro assume."
          </p>
        </div>
      </main>
    </>
  )
}
