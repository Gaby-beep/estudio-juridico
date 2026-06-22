import { studio } from '../data/content'

export default function Hero() {
  return (
    <section style={styles.hero}>
      <div className="container">
        <p style={styles.eyebrow}>Estudio jurídico</p>
        <h1 style={styles.title}>{studio.tagline}</h1>
        <p style={styles.description}>{studio.description}</p>
        <div style={styles.actions}>
          <a href="#contacto" style={styles.primaryBtn}>
            Reservar consulta
          </a>
          <a href="#areas" style={styles.secondaryBtn}>
            Conocer más
          </a>
        </div>
      </div>
    </section>
  )
}

const styles = {
  hero: {
    background: 'var(--color-navy)',
    padding: '80px 0',
  },
  eyebrow: {
    fontFamily: 'var(--font-serif)',
    fontSize: '13px',
    letterSpacing: '0.04em',
    color: 'var(--color-coral)',
    marginBottom: '12px',
  },
  title: {
    fontSize: '38px',
    color: 'var(--color-text-on-navy)',
    maxWidth: '600px',
    marginBottom: '18px',
  },
  description: {
    fontSize: '16px',
    color: 'var(--color-text-on-navy-muted)',
    maxWidth: '460px',
    marginBottom: '32px',
  },
  actions: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    background: 'var(--color-coral)',
    color: 'var(--color-text-on-navy)',
    padding: '12px 24px',
    borderRadius: 'var(--radius-md)',
    fontSize: '14px',
    fontWeight: 500,
  },
  secondaryBtn: {
    background: 'transparent',
    color: 'var(--color-text-on-navy)',
    border: '1px solid var(--color-coral)',
    padding: '12px 24px',
    borderRadius: 'var(--radius-md)',
    fontSize: '14px',
  },
}
