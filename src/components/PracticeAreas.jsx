import { practiceAreas } from '../data/content'

export default function PracticeAreas() {
  return (
    <section id="areas">
      <div className="container">
        <h2 style={styles.heading}>Áreas de práctica</h2>
        <div style={styles.grid}>
          {practiceAreas.map((area) => (
            <div key={area.id} style={styles.card}>
              <i className={`ti ${area.icon}`} style={styles.icon} aria-hidden="true" />
              <h3 style={styles.cardTitle}>{area.title}</h3>
              <p style={styles.cardText}>{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  heading: {
    fontSize: '24px',
    color: 'var(--color-coral)',
    textAlign: 'center',
    marginBottom: '28px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
  },
  card: {
    border: 'var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    padding: '24px',
    textAlign: 'center',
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
  },
}
