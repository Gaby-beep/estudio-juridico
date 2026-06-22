import { values } from '../data/content'

export default function Values() {
  return (
    <section id="sobre-nosotros" style={styles.section}>
      <div className="container">
        <h2 style={styles.heading}>Sobre nosotros</h2>
        <p style={styles.intro}>
          Somos especialistas en derecho civil, familia y laboral. Acompañamos a nuestros
          clientes con compromiso, responsabilidad y transparencia. Contamos con amplia
          experiencia en la defensa de derechos y asesoramiento legal integral para personas
          y empresas.
        </p>
        <div style={styles.grid}>
          {values.map((value) => (
            <div key={value.id} style={styles.card}>
              <i className={`ti ${value.icon}`} style={styles.icon} aria-hidden="true" />
              <h3 style={styles.cardTitle}>{value.title}</h3>
              <p style={styles.cardText}>{value.description}</p>
              <a href={value.link} style={styles.cardBtn}>
                Ver más
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    background: 'var(--color-cream)',
  },
  heading: {
    fontSize: '24px',
    color: 'var(--color-coral)',
    textAlign: 'center',
    marginBottom: '16px',
  },
  intro: {
    fontSize: '15px',
    color: 'var(--color-text-secondary)',
    textAlign: 'center',
    maxWidth: '720px',
    margin: '0 auto 32px',
    lineHeight: 1.8,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
  },
  card: {
    background: 'rgba(212, 175, 55, 0.06)',
    borderTop: '3px solid var(--color-coral)',
    borderRadius: 'var(--radius-md)',
    padding: '24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  icon: {
    fontSize: '24px',
    color: 'var(--color-coral)',
  },
  cardTitle: {
    fontSize: '17px',
    color: 'var(--color-coral)',
    margin: '16px 0 8px',
  },
  cardText: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    lineHeight: 1.6,
    marginBottom: '16px',
  },
  cardBtn: {
    display: 'inline-block',
    background: 'var(--color-coral)',
    color: 'var(--color-navy)',
    padding: '8px 18px',
    borderRadius: 'var(--radius-md)',
    fontSize: '13px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
  },
}
